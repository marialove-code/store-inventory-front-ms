import axios, { AxiosError, type AxiosRequestConfig, type InternalAxiosRequestConfig } from 'axios';
import { message } from 'antd';
import type { Result } from './types/global';

export type { Result, PageResult } from './types/global';
export type { ApiResponse } from './types/global';

/** 与后端 ResultCode.SUCCESS 一致 */
const SUCCESS_CODE = 200;
/** 与后端 ResultCode.TOKEN_EXPIRED 一致 */
const TOKEN_EXPIRED = 1102;

function isResultPayload(data: unknown): data is Result<unknown> {
  return (
    data !== null &&
    typeof data === 'object' &&
    'code' in data &&
    typeof (data as Result).code === 'number'
  );
}

/** 登录/注册页自行展示业务错误文案 */
function isAuthPage() {
  const path = window.location.pathname;
  return path === '/login' || path === '/register';
}

/** 从业务 reject 或 Axios 错误中读取 code */
export function getApiErrorCode(err: unknown): number | undefined {
  if (isResultPayload(err)) return err.code;
  if (err && typeof err === 'object' && 'response' in err) {
    const body = (err as AxiosError<{ code?: number }>).response?.data;
    if (isResultPayload(body)) return body.code;
  }
  return undefined;
}

/** 成功响应提示：优先 data 为字符串时的文案（如「共修改 2 条」），否则 message */
export function getApiSuccessMessage(
  res: { message?: string; data?: unknown },
  fallback = '操作成功'
): string {
  if (typeof res?.data === 'string' && res.data.trim()) {
    return res.data.trim();
  }
  if (res?.message?.trim()) {
    return res.message.trim();
  }
  return fallback;
}

/** 从业务 reject 或 Axios 错误中读取 message */
export function getApiErrorMessage(err: unknown, fallback = '请求失败'): string {
  if (isResultPayload(err)) return err.message || fallback;
  if (err && typeof err === 'object' && 'response' in err) {
    const body = (err as AxiosError<{ code?: number; message?: string }>).response?.data;
    if (body?.message) return body.message;
  }
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}

/** 拦截器已弹过业务错误提示时为 true，页面 catch 勿重复 message.error */
export function isApiErrorHandled(err: unknown): boolean {
  return Boolean(
    err &&
      typeof err === 'object' &&
      '__errorHandled' in err &&
      (err as { __errorHandled?: boolean }).__errorHandled
  );
}

/** 仅当拦截器未提示时再弹错（网络异常等） */
export function notifyApiError(err: unknown, fallback = '请求失败') {
  if (isApiErrorHandled(err)) return;
  showError(getApiErrorMessage(err, fallback));
}

function markErrorHandled<T extends object>(err: T): T & { __errorHandled: true } {
  return Object.assign(err, { __errorHandled: true as const });
}

function createBusinessError(data: Result<unknown>) {
  return { ...data, __errorHandled: true as const };
}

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
  (response) => {
    // 文件流下载需保留完整 AxiosResponse（含 headers）
    if (response.config.responseType === 'blob') {
      return response;
    }

    const data = response.data;
    if (!isResultPayload(data)) {
      return data as unknown as typeof response;
    }

    // HTTP 200 但业务 code 非 200（如 500、1001、10403 等）
    if (data.code === SUCCESS_CODE) {
      return data as unknown as typeof response;
    }

    // Token 过期：构造 Axios 错误，交给下方 error 拦截器刷新
    if (data.code === TOKEN_EXPIRED) {
      return Promise.reject({
        config: response.config,
        response,
        isAxiosError: true,
      } as AxiosError);
    }

    if (!isAuthPage()) {
      showError(data.message || '操作失败');
      return Promise.reject(createBusinessError(data));
    }
    return Promise.reject(data);
  },
  async (error: AxiosError<{ code?: number; message?: string }>) => {
    const config = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const httpStatus = error.response?.status;

    // blob 请求的错误体为 Blob，不走 JSON 业务码解析
    if (config?.responseType === 'blob') {
      return Promise.reject(error);
    }

    const body = error.response?.data;
    const code = isResultPayload(body) ? body.code : undefined;
    const errMsg = getApiErrorMessage(error);

    if (isAuthPage()) {
      return Promise.reject(error);
    }

    if (httpStatus === 401) {
      showError('登录已失效，请重新登录');
      logout();
      return Promise.reject(markErrorHandled(error));
    }

    if (code !== TOKEN_EXPIRED || config?._retry) {
      if (code && code !== SUCCESS_CODE && code !== TOKEN_EXPIRED) {
        showError(errMsg);
        return Promise.reject(markErrorHandled(error));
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
        '/auth/refreshToken',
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

/** 文件流下载（Excel 等，与 http 共用 axiosInstance） */
export function httpBlob(config: {
  url: string;
  method?: 'get' | 'post';
  data?: unknown;
  params?: Record<string, unknown>;
  timeout?: number;
}) {
  return axiosInstance.request({
    method: config.method ?? 'get',
    url: config.url,
    data: config.data,
    params: config.params,
    responseType: 'blob',
    timeout: config.timeout ?? 120000,
  });
}

/** @deprecated 请使用 http */
const request = http;

export default request;
