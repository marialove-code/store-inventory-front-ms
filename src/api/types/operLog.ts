/** 操作日志列表查询参数（对接 GET /system/operate/log/list） */
export interface OperLogListParams {
  userName?: string;
  module?: string;
  operateType?: string;
  /** 1-成功 0-失败 */
  operateStatus?: number;
  beginTime?: string;
  endTime?: string;
  pageNum?: number;
  pageSize?: number;
}

/** 操作日志列表项 */
export interface OperLogListItem {
  id: string;
  userName: string;
  nickName: string;
  module: string;
  operateType: string;
  requestUrl: string;
  requestMethod: string;
  /** 1-成功 0-失败 */
  operateStatus: number;
  costTime: number;
  operateIp: string;
  operateTime: string;
  requestParams?: string;
  responseMsg?: string;
}

/** 分页响应 */
export interface OperLogPageResult {
  records: OperLogListItem[];
  total: number;
  current: number;
  size: number;
}
