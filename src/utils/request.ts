import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

// ======================================
// 状态管理
// ======================================
let isRefreshing = false;
let requestQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

// ======================================
// Token 工具（统一管理，方便后面扩展 Pinia）
// ======================================
const TokenService = {
  getToken: () => sessionStorage.getItem("token"),
  getRefreshToken: () => sessionStorage.getItem("refreshToken"),
  setToken: (t: string) => sessionStorage.setItem("token", t),
  setRefreshToken: (t: string) =>
    sessionStorage.setItem("refreshToken", t),
  clear: () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("refreshToken");
  },
};

// ======================================
// axios 实例
// ======================================
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// refresh 专用实例（无拦截器防循环）
const refreshAxios = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 10000,
  withCredentials: true,
});

// ======================================
// request 拦截器
// ======================================
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = TokenService.getToken();

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// ======================================
// response 拦截器
// ======================================
request.interceptors.response.use(
  (response: AxiosResponse) => response.data,

  async (error: AxiosError<any>) => {
    const config = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    const code = error.response?.data?.code;
    const TOKEN_EXPIRED = 1102;

    // 登录页直接不处理
    if (window.location.pathname === "/login") {
      return Promise.reject(error);
    }

    // ======================================
    // ✅ 核心：token失效 直接退出 不弹框
    // ======================================
    if (code === TOKEN_EXPIRED) {
      logout();
      return Promise.reject(error);
    }

    // 其他错误正常抛出
    if (code !== TOKEN_EXPIRED || config._retry) {
      return Promise.reject(error);
    }

    config._retry = true;

    // ======================================
    // 如果正在刷新 → 加入队列等待
    // ======================================
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        requestQueue.push({
          resolve: (token: string) => {
            try {
              config.headers.Authorization = `Bearer ${token}`;
              resolve(request(config));
            } catch (e) {
              reject(e);
            }
          },
          reject,
        });
      });
    }

    // ======================================
    // 开始刷新
    // ======================================
    isRefreshing = true;

    try {
      const refreshToken = TokenService.getRefreshToken();

      if (!refreshToken) {
        throw new Error("Missing refresh token");
      }

      const res = await refreshAxios.post(
        "/auth/refresh",
        {},
        {
          headers: { refreshToken },
        }
      );

      const data = res.data?.data ?? res.data;

      const newToken = data?.token;
      const newRefreshToken = data?.refreshToken;

      if (!newToken) {
        throw new Error("Invalid refresh response");
      }

      // 更新 token
      TokenService.setToken(newToken);
      if (newRefreshToken) {
        TokenService.setRefreshToken(newRefreshToken);
      }

      // ======================================
      // 执行队列
      // ======================================
      requestQueue.forEach((p) => p.resolve(newToken));
      requestQueue = [];

      // 重试当前请求
      config.headers.Authorization = `Bearer ${newToken}`;
      return request(config);
    } catch (err) {
      // ======================================
      // refresh 失败 → 全部失败
      // ======================================
      requestQueue.forEach((p) => p.reject(err));
      requestQueue = [];

      logout();

      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }
);

// ======================================
// logout（统一出口）
// ======================================
function logout() {
  TokenService.clear();

  // 避免重复跳转
  if (window.location.pathname !== "/login") {
    window.location.replace("/login");
  }
}

export default request;