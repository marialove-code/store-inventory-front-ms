import type { PageParams } from './global';

export interface SysUserVo {
  id: string;
  userName: string;
  nickName?: string;
  phone?: string;
  status: number;
  createTime?: string;
}

export interface UserListParams extends PageParams {
  keyword?: string;
}
