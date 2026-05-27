import { http, httpBlob } from '../request';
import type { LoginLogListParams, LoginLogPageResult } from '../types/loginLog';

/**
 * 系统登录日志 API（当前页面使用 mock，仅预留字段与路径）
 */
export const loginLogApi = {
  /** GET /system/login/log/list 登录日志列表 */
  getList: (params?: LoginLogListParams) =>
    http.get<LoginLogPageResult>('/system/login/log/list', { params }),

  /** GET /system/login/log/export 导出 Excel */
  export: (params?: LoginLogListParams) =>
    httpBlob({ url: '/system/login/log/export', method: 'get', params }),

  /** DELETE /system/login/log/clear 清空日志 */
  clear: () => http.delete<void>('/system/login/log/clear'),
};
