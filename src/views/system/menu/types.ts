/** 菜单实体 */
export interface Menu {
  id: string;
  parentId: string;
  permName: string;
  path?: string;
  component?: string;
  icon?: string;
  permType: 'M' | 'C' | 'F';
  permCode?: string;
  sort: number;
  status: number;
  createTime?: string;
  children?: Menu[];
}

/** 树形节点类型 */
export interface MenuTreeNode extends Menu {
  children?: MenuTreeNode[];
}
