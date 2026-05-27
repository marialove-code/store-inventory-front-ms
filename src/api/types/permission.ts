import type { PageParams } from './global';

export interface SysPermissionVo {
  id: string;
  permName: string;
  permCode: string;
  parentId?: string;
  type?: number;
  status: number;
  sort?: number;
  children?: SysPermissionVo[];
}

export interface PermissionListParams extends PageParams {
  keyword?: string;
}
