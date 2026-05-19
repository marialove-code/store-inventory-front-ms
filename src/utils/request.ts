import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

/**
 * ======================================
 * 后端统一返回结构
 * ======================================
 */
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

/**
 * ======================================
 * 刷新状态控制
 * ======================================
 */
let isRefreshing = false;

/**
 * 等待队列
 */
let requestQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

/**
 * ======================================
 * Token 工具类
 * ======================================
 */
const TokenService = {

  getToken: () =>
    sessionStorage.getItem("token"),

  getRefreshToken: () =>
    sessionStorage.getItem("refreshToken"),

  setToken: (token: string) =>
    sessionStorage.setItem("token", token),

  setRefreshToken: (refreshToken: string) =>
    sessionStorage.setItem(
      "refreshToken",
      refreshToken
    ),

  clear: () => {

    sessionStorage.removeItem("token");

    sessionStorage.removeItem("refreshToken");
  },
};

/**
 * ======================================
 * 主 axios 实例
 * ======================================
 */
const request = axios.create({

  baseURL:
    import.meta.env.VITE_API_BASE_URL || "/api",

  timeout: 10000,

  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * ======================================
 * refresh 专用实例
 * 防止 refresh 死循环
 * ======================================
 */
const refreshAxios = axios.create({

  baseURL:
    import.meta.env.VITE_API_BASE_URL || "/api",

  timeout: 10000,

  withCredentials: true,
});

/**
 * ======================================
 * 请求拦截器
 * ======================================
 */
request.interceptors.request.use(

  (
    config: InternalAxiosRequestConfig
  ) => {

    const token =
      TokenService.getToken();

    if (token && config.headers) {

      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error: AxiosError) => {

    return Promise.reject(error);
  }
);

/**
 * ======================================
 * 响应拦截器
 * ======================================
 */
request.interceptors.response.use(

  /**
   * 直接返回后端 Result<T>
   *
   * 页面最终拿到：
   * {
   *   code,
   *   message,
   *   data
   * }
   */
  (response) => {

    return response.data;
  },

  async (
    error: AxiosError<any>
  ) => {

    const config =
      error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

    /**
     * 后端业务码
     */
    const code =
      error.response?.data?.code;

    /**
     * token 过期业务码
     */
    const TOKEN_EXPIRED = 1102;

    /**
     * 登录页不处理
     */
    if (
      window.location.pathname === "/login"
    ) {

      return Promise.reject(error);
    }

    /**
     * 非 token 过期
     * 或已经重试过
     */
    if (
      code !== TOKEN_EXPIRED ||
      config._retry
    ) {

      return Promise.reject(error);
    }

    /**
     * 标记已经重试
     */
    config._retry = true;

    /**
     * ======================================
     * 正在刷新
     * 进入等待队列
     * ======================================
     */
    if (isRefreshing) {

      return new Promise(
        (resolve, reject) => {

          requestQueue.push({

            resolve: (
              token: string
            ) => {

              try {

                if (config.headers) {

                  config.headers.Authorization =
                    `Bearer ${token}`;
                }

                resolve(
                  request(config)
                );

              } catch (e) {

                reject(e);
              }
            },

            reject,
          });
        }
      );
    }

    /**
     * ======================================
     * 开始刷新 token
     * ======================================
     */
    isRefreshing = true;

    try {

      const refreshToken =
        TokenService.getRefreshToken();

      if (!refreshToken) {

        throw new Error(
          "Missing refresh token"
        );
      }

      /**
       * 调用 refresh 接口
       */
      const res = await refreshAxios.post(
        "/auth/refresh",
        {},
        {
          headers: {
            refreshToken,
          },
        }
      );

      /**
       * 兼容：
       * res.data.data
       * res.data
       */
      const data =
        res.data?.data ?? res.data;

      const newToken =
        data?.token;

      const newRefreshToken =
        data?.refreshToken;

      if (!newToken) {

        throw new Error(
          "Invalid refresh response"
        );
      }

      /**
       * 更新 token
       */
      TokenService.setToken(
        newToken
      );

      if (newRefreshToken) {

        TokenService.setRefreshToken(
          newRefreshToken
        );
      }

      /**
       * ======================================
       * 执行等待队列
       * ======================================
       */
      requestQueue.forEach((p) =>
        p.resolve(newToken)
      );

      requestQueue = [];

      /**
       * 重试当前请求
       */
      if (config.headers) {

        config.headers.Authorization =
          `Bearer ${newToken}`;
      }

      return request(config);

    } catch (err) {

      /**
       * refresh 失败
       */
      requestQueue.forEach((p) =>
        p.reject(err)
      );

      requestQueue = [];

      logout();

      return Promise.reject(err);

    } finally {

      isRefreshing = false;
    }
  }
);

/**
 * ======================================
 * 统一退出登录
 * ======================================
 */
function logout() {

  TokenService.clear();

  /**
   * 防止重复跳转
   */
  if (
    window.location.pathname !== "/login"
  ) {

    window.location.replace("/login");
  }
}

export default request;