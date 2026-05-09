import axios, { AxiosError, AxiosResponse } from "axios";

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
  withCredentials: true, // 如果你后端用 session/cookie 可以保留
});

/**
 * ==============================
 * 2. 请求拦截器：自动带 token
 * ==============================
 */
request.interceptors.request.use(
  (config) => {
    // 从 sessionStorage 获取 token（刷新页面会丢）
    const token = sessionStorage.getItem("token");

    // 如果存在 token，则统一加到请求头
    if (token) {
      config.headers.Authorization = token;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * ==============================
 * 3. 响应拦截器（核心逻辑）
 * ==============================
 */
request.interceptors.response.use(
  (response: AxiosResponse) => {
    // 统一返回后端 data（减少一层 .data）
    return response.data;
  },

  (error: AxiosError) => {
    console.error("接口请求错误：", error);

    /**
     * =====================================
     * A. HTTP 状态码处理（最重要）
     * =====================================
     * 401：未登录 / token失效
     * 403：无权限
     */
    const status = error.response?.status;

    if (status === 401 || status === 100403) {
      handleUnauthorized("HTTP_UNAUTHORIZED");
      return Promise.reject(error);
    }

    /**
     * =====================================
     * B. 后端业务码处理（你自定义）
     * =====================================
     */
    const data: any = error.response?.data;
    const code = data?.code;
    const msg = data?.msg;

    if (
      code === 10500 ||
      msg === "未登录，请重新登录" ||
      msg === "登录已过期"
    ) {
      handleUnauthorized("BUSINESS_UNAUTHORIZED");
      return Promise.reject(error);
    }

    /**
     * =====================================
     * C. 网络错误（没有 response）
     * =====================================
     */
    if (!error.response) {
      console.warn("网络异常或后端未响应");
      handleUnauthorized("NETWORK_ERROR");
    }

    return Promise.reject(error);
  }
);

/**
 * ==============================
 * 4. 统一退出登录处理
 * ==============================
 */

/**
 * TS 类型：防止 any 报错
 */
type LogoutReason =
  | "HTTP_UNAUTHORIZED"
  | "BUSINESS_UNAUTHORIZED"
  | "NETWORK_ERROR";

/**
 * 统一处理未登录 / token失效
 */
function handleUnauthorized(reason: LogoutReason): void {
  console.warn("退出登录原因：", reason);

  // 清除 token
  sessionStorage.removeItem("token");

  // 防止重复跳转（避免死循环）
  if (window.location.pathname !== "/login") {
    window.location.replace("/login");
  }
}

export default request;