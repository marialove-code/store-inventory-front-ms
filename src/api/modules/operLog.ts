import { http, httpBlob } from '../request';
import type { OperLogListParams, OperLogPageResult } from '../types/operLog';

/**
 * 系统操作日志 API
 */
export const operLogApi = {
  /** GET /system/operate/log/list 操作日志列表 */
  getList: (params?: OperLogListParams) =>
    http.get<OperLogPageResult>('/system/operate/log/list', { params }),

  /** GET /system/operate/log/export 导出 Excel */
  export: (params?: OperLogListParams) =>
    httpBlob({ url: '/system/operate/log/export', method: 'get', params }),

  /** GET /system/login/mylog/operList 当前用户操作日志列表（无需权限） */
  myList: (params?: OperLogListParams) =>
    http.get<OperLogPageResult>('/system/login/mylog/operList', { params }),

  /** GET /system/login/mylog/operExport 导出当前用户操作日志（无需权限） */
  myExport: (params?: OperLogListParams) =>
    httpBlob({ url: '/system/login/mylog/operExport', method: 'get', params }),
};
