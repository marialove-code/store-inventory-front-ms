import { http, httpBlob } from '../request';
import type { LoginLogListParams, LoginLogPageResult } from '../types/loginLog';

/**
 * 系统登录日志 API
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

  /** GET /system/login/mylog/loglist 当前用户登录日志列表（无需权限） */
  myList: (params?: LoginLogListParams) =>
    http.get<LoginLogPageResult>('/system/login/mylog/loglist', { params }),

  /** GET /system/login/mylog/logExport 导出当前用户登录日志（无需权限） */
  myExport: (params?: LoginLogListParams) =>
    httpBlob({ url: '/system/login/mylog/logExport', method: 'get', params }),
};
