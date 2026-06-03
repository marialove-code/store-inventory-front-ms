/** 登录日志列表查询参数（对接 GET /system/login/log/list） */
export interface LoginLogListParams {
  userName?: string;
  nickName?: string;
  loginIp?: string;
  /** 1-成功 0-失败 */
  loginStatus?: number;
  beginTime?: string;
  endTime?: string;
  pageNum?: number;
  pageSize?: number;
}

/** 登录日志列表项（对齐后端 SysLoginLog） */
export interface LoginLogListItem {
  id: string | number;
  userId?: string | number;
  userName: string;
  nickName: string;
  loginIp: string;
  loginAddress: string;
  browser: string;
  operatingSystem: string;
  /** 1-成功 0-失败 */
  loginStatus: number;
  failReason?: string;
  userAgent?: string;
  loginTime: string;
  createdTime?: string;
}

/** 分页响应 */
export interface LoginLogPageResult {
  records: LoginLogListItem[];
  total: number;
  current: number;
  size: number;
}
