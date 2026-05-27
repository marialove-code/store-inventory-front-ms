import type { DataNode } from 'antd/es/tree';

/** 权限实体 */
export interface Permission {
  id: string;
  parentId: string;
  permName: string;
  permType: string;
  path?: string;
  component?: string;
  permCode?: string;
  icon?: string;
  sort: number;
  status: number;
  createTime: string;
}

/** 权限树节点（用于上级选择） */
export interface PermissionTreeNode extends DataNode {
  title: string;
  key: React.Key;
  children?: PermissionTreeNode[];
}
