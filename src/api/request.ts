import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

/** 后端统一返回结构 */
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

let isRefreshing = false;

let requestQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const TokenService = {
  getToken: () => sessionStorage.getItem('token'),
  getRefreshToken: () => sessionStorage.getItem('refreshToken'),
  setToken: (token: string) => sessionStorage.setItem('token', token),
  setRefreshToken: (refreshToken: string) => sessionStorage.setItem('refreshToken', refreshToken),
  clear: () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('refreshToken');
  },
};

const request = axios.create({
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

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = TokenService.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

request.interceptors.response.use(
  (response) => response.data,
  async (error: AxiosError<{ code?: number }>) => {
    const config = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const code = error.response?.data?.code;
    const TOKEN_EXPIRED = 1102;

    if (window.location.pathname === '/login') {
      return Promise.reject(error);
    }

    if (code !== TOKEN_EXPIRED || config._retry) {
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
              resolve(request(config));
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
      if (!refreshToken) {
        throw new Error('Missing refresh token');
      }

      const res = await refreshAxios.post('/auth/refresh', {}, { headers: { refreshToken } });
      const data = res.data?.data ?? res.data;
      const newToken = data?.token;
      const newRefreshToken = data?.refreshToken;

      if (!newToken) {
        throw new Error('Invalid refresh response');
      }

      TokenService.setToken(newToken);
      if (newRefreshToken) {
        TokenService.setRefreshToken(newRefreshToken);
      }

      requestQueue.forEach((p) => p.resolve(newToken));
      requestQueue = [];

      if (config.headers) {
        config.headers.Authorization = `Bearer ${newToken}`;
      }

      return request(config);
    } catch (err) {
      requestQueue.forEach((p) => p.reject(err));
      requestQueue = [];
      logout();
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  },
);

function logout() {
  TokenService.clear();
  if (window.location.pathname !== '/login') {
    window.location.replace('/login');
  }
}

export default request;
