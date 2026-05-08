import axios from 'axios';

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api', 
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,  // 你的原有配置，完全保留
});

// ===================== 【只加这一段：自动带 Token】 =====================
request.interceptors.request.use(
  (config) => {
    // 从 sessionStorage 取 token（关浏览器自动清空）
    const token = sessionStorage.getItem('token');
    
    // 有 token 就自动加到请求头，没有就不动
    if (token) {
      config.headers.Authorization = token;
    }

    return config;
  },
  (err) => Promise.reject(err)
);
// ======================================================================

// 响应拦截器（你原来的，完全不动）
request.interceptors.response.use(
  (res) => res.data, 
  (err) => {
    console.error('响应错误:', err);
    return Promise.reject(err);
  }
);

export default request;