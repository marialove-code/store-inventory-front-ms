import { http, httpBlob } from '../request';
import type { OperLogListParams, OperLogPageResult } from '../types/operLog';

/**
 * 系统操作日志 API（当前页面使用 mock，仅预留字段与路径）
 */
export const operLogApi = {
  /** GET /system/operate/log/list 操作日志列表 */
  getList: (params?: OperLogListParams) =>
    http.get<OperLogPageResult>('/system/operate/log/list', { params }),

  /** GET /system/operate/log/export 导出 Excel */
  export: (params?: OperLogListParams) =>
    httpBlob({ url: '/system/operate/log/export', method: 'get', params }),
};
