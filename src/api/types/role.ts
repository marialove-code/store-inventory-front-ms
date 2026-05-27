import type { PageParams } from './global';

export interface SysRoleVo {
  id: string;
  roleName: string;
  roleCode?: string;
  status: number;
  sort?: number;
  remark?: string;
  createTime?: string;
}

export interface RoleListParams extends PageParams {
  keyword?: string;
}
