import type { DataNode } from 'antd/es/tree';

/** 角色实体 */
export interface Role {
  id: string;
  roleName: string;
  roleCode: string;
  remark: string;
  status: number;
  createTime: string;
}

/** 权限树节点 */
export interface PermissionTreeNode extends DataNode {
  title: string;
  key: React.Key;
  children?: PermissionTreeNode[];
}
