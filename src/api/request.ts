import axios, { AxiosError, type AxiosRequestConfig, type InternalAxiosRequestConfig } from 'axios';
import { message } from 'antd';
import type { Result } from './types/global';

export type { Result, PageResult } from './types/global';
export type { ApiResponse } from './types/global';

const TOKEN_EXPIRED = 1102;

let isRefreshing = false;
let requestQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

export const TokenService = {
  getToken: () => sessionStorage.getItem('token'),
  getRefreshToken: () => sessionStorage.getItem('refreshToken'),
  setToken: (token: string) => sessionStorage.setItem('token', token),
  setRefreshToken: (refreshToken: string) => sessionStorage.setItem('refreshToken', refreshToken),
  clear: () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('refreshToken');
  },
};

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

const refreshAxios = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  withCredentials: true,
});

function logout() {
  TokenService.clear();
  if (window.location.pathname !== '/login') {
    window.location.replace('/login');
  }
}

function showError(msg: string) {
  if (msg) message.error(msg);
}

axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = TokenService.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      const { resolveMockResponse } = await import('@/mock/demo/mockResolver');
      const mockResult = await resolveMockResponse(config);
      if (mockResult !== null) {
        config.adapter = async (cfg) => ({
          data: mockResult,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: cfg,
          request: {},
        });
      }
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  // 拦截器直接返回后端 JSON body（Result），非 AxiosResponse
  (response) => response.data as unknown as typeof response,
  async (error: AxiosError<{ code?: number; message?: string }>) => {
    const config = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const httpStatus = error.response?.status;
    const code = error.response?.data?.code;
    const errMsg = error.response?.data?.message || error.message || '请求失败';

    if (window.location.pathname === '/login') {
      return Promise.reject(error);
    }

    if (httpStatus === 401) {
      showError('登录已失效，请重新登录');
      logout();
      return Promise.reject(error);
    }

    if (code !== TOKEN_EXPIRED || config?._retry) {
      if (code && code !== 200 && code !== TOKEN_EXPIRED) {
        showError(errMsg);
      }
      return Promise.reject(error);
    }

    config._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        requestQueue.push({
          resolve: (token: string) => {
            try {
              if (config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
              }
              resolve(axiosInstance(config));
            } catch (e) {
              reject(e);
            }
          },
          reject,
        });
      });
    }

    isRefreshing = true;

    try {
      const refreshToken = TokenService.getRefreshToken();
      if (!refreshToken) throw new Error('Missing refresh token');

      const res = await refreshAxios.post<Result<{ token: string; refreshToken?: string }>>(
        '/auth/refresh',
        {},
        { headers: { refreshToken } }
      );
      const data = (res.data as Result<{ token: string; refreshToken?: string }>)?.data ?? res.data;
      const newToken = (data as { token?: string })?.token;
      const newRefreshToken = (data as { refreshToken?: string })?.refreshToken;

      if (!newToken) throw new Error('Invalid refresh response');

      TokenService.setToken(newToken);
      if (newRefreshToken) TokenService.setRefreshToken(newRefreshToken);

      requestQueue.forEach((p) => p.resolve(newToken));
      requestQueue = [];

      if (config.headers) {
        config.headers.Authorization = `Bearer ${newToken}`;
      }

      return axiosInstance(config);
    } catch (err) {
      requestQueue.forEach((p) => p.reject(err));
      requestQueue = [];
      logout();
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }
);

/** JSON 请求（页面统一使用，禁止直接 axios） */
export const http = {
  get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<Result<T>> {
    return axiosInstance.get(url, config);
  },
  post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<Result<T>> {
    return axiosInstance.post(url, data, config);
  },
  put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<Result<T>> {
    return axiosInstance.put(url, data, config);
  },
  delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<Result<T>> {
    return axiosInstance.delete(url, config);
  },
};

/** 文件流下载（Excel 等） */
export async function httpBlob(config: {
  url: string;
  method?: 'get' | 'post';
  data?: unknown;
  params?: Record<string, unknown>;
  timeout?: number;
}) {
  const token = TokenService.getToken();
  return axios({
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
    timeout: config.timeout ?? 120000,
    withCredentials: true,
    responseType: 'blob',
    method: config.method ?? 'get',
    url: config.url,
    data: config.data,
    params: config.params,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
}

/** @deprecated 请使用 http */
const request = http;

export default request;
