import type { ProductCategory, CategoryTreeNode } from './types';

export const cleanTreeData = (data: ProductCategory[]): CategoryTreeNode[] =>
  data.map((item) => {
    const node: CategoryTreeNode = { ...item };
    if (item.children && item.children.length > 0) {
      node.children = cleanTreeData(item.children);
    } else {
      node.children = undefined;
    }
    return node;
  });

export const flattenForParentSelect = (
  list: ProductCategory[],
  excludeId?: string
): ProductCategory[] => {
  let result: ProductCategory[] = [];
  list.forEach((item) => {
    if (excludeId && item.id === excludeId) return;
    result.push(item);
    if (item.children?.length) {
      result = result.concat(flattenForParentSelect(item.children, excludeId));
    }
  });
  return result;
};

export const updateTreeStatus = (
  list: CategoryTreeNode[],
  id: string,
  status: number
): CategoryTreeNode[] =>
  list.map((node) => {
    if (node.id === id) return { ...node, status };
    if (node.children) return { ...node, children: updateTreeStatus(node.children, id, status) };
    return node;
  });
