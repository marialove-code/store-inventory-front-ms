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

/** 登录日志列表项 */
export interface LoginLogListItem {
  id: string;
  userName: string;
  nickName: string;
  loginIp: string;
  loginAddress: string;
  deviceInfo: string;
  /** 1-成功 0-失败 */
  loginStatus: number;
  failReason?: string;
  loginTime: string;
  /** 是否异常登录（异地、频繁失败等） */
  abnormal?: boolean;
}

/** 分页响应 */
export interface LoginLogPageResult {
  records: LoginLogListItem[];
  total: number;
  current: number;
  size: number;
}
