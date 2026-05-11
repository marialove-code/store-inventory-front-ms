import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

/**
 * ==============================
 * 1. 创建 axios 实例
 * ==============================
 */
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

/**
 * 是否正在刷新 Token
 */
let isRefreshing = false;

/**
 * 等待队列
 */
let requests: Array<(token: string) => void> = [];

/**
 * ==============================
 * 2. 请求拦截器（自动带 token）
 * ==============================
 */
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 从 sessionStorage 拿 token（和登录页一致）
    const token = sessionStorage.getItem("token");

    if (token) {
      // 🔥 关键：必须加 Bearer
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * ==============================
 * 3. 响应拦截器（完全匹配你的后端）
 * ==============================
 */
request.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },

  async (error: AxiosError<any>) => {
    console.error("接口异常：", error);
    const originalRequest: any = error.config;

    // 获取后端返回的 业务code
    const resCode = error.response?.data?.code;
    const resMsg  = error.response?.data?.msg;

    // ==============================================
    // 🔥 你的后端状态码：10401 / 1109 = 未登录 / token过期
    // ==============================================
    if (
      (resCode === 10401 || resCode === 1109) &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve) => {
          requests.push((token: string) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(request(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = sessionStorage.getItem("refreshToken");
        if (!refreshToken) {
          logout();
          return Promise.reject(error);
        }

        // 调用刷新接口
        const res: any = await request.post("/auth/refreshToken", null, {
          params: { refreshToken },
        });

        // 你的后端返回：res.data.token
        const newToken = res.data.token;

        // 保存
        sessionStorage.setItem("token", newToken);

        // 重试队列
        requests.forEach((cb) => cb(newToken));
        requests = [];

        // 重试请求
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return request(originalRequest);

      } catch (e) {
        logout();
        return Promise.reject(e);
      } finally {
        isRefreshing = false;
      }
    }

    // ==============================================
    // 403 / 1201 = 无权限
    // ==============================================
    if (resCode === 1201 || error.response?.status === 10403) {
      console.warn("无权限访问");
    }

    return Promise.reject(error);
  }
);

/**
 * ==============================
 * 4. 退出登录
 * ==============================
 */
function logout(): void {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("refreshToken");
  if (window.location.pathname !== "/login") {
    window.location.replace("/login");
  }
}

export default request;