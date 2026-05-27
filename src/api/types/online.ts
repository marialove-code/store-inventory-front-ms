import type { PageParams } from './global';

export interface OnlineUserVo {
  tokenKey: string;
  userName?: string;
  ipaddr?: string;
  loginTime?: string;
}

export interface OnlineListParams extends PageParams {
  keyword?: string;
}

export interface RedisPageParams extends PageParams {
  keyword?: string;
}
