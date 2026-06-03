/** 操作日志列表查询参数（对接 GET /system/operate/log/list） */
export interface OperLogListParams {
  username?: string;
  title?: string;
  operationType?: string;
  /** 1-成功 0-失败 */
  operateStatus?: number;
  beginTime?: string;
  endTime?: string;
  pageNum?: number;
  pageSize?: number;
}

/** 操作日志列表项（对齐 SysOperationLog） */
export interface OperLogListItem {
  id: string | number;
  username: string;
  title: string;
  operationType: string;
  requestMethod: string;
  requestUri: string;
  ipAddress: string;
  browser?: string;
  operatingSystem?: string;
  requestParams?: string;
  /** 1-成功 0-失败 */
  operateStatus: number;
  errorMessage?: string;
  createTime: string;
  updateTime?: string;
}

/** 分页响应 */
export interface OperLogPageResult {
  records: OperLogListItem[];
  total: number;
  current: number;
  size: number;
}
