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

/** 在树中查找分类节点 */
export function findCategoryNode(
  list: ProductCategory[],
  id: string
): ProductCategory | undefined {
  for (const item of list) {
    if (item.id === id) return item;
    if (item.children?.length) {
      const found = findCategoryNode(item.children, id);
      if (found) return found;
    }
  }
  return undefined;
}

/** 统计直接+间接子分类数量 */
export function countDescendants(node?: ProductCategory): number {
  if (!node?.children?.length) return 0;
  return node.children.reduce((sum, child) => sum + 1 + countDescendants(child), 0);
}

/** 若存在已禁用的上级分类则返回该祖先（启用子级前校验） */
export function findDisabledAncestor(
  list: ProductCategory[],
  id: string,
  ancestors: ProductCategory[] = []
): ProductCategory | undefined {
  for (const item of list) {
    if (item.id === id) {
      for (let i = ancestors.length - 1; i >= 0; i -= 1) {
        if (ancestors[i].status !== 1) return ancestors[i];
      }
      return undefined;
    }
    if (item.children?.length) {
      const found = findDisabledAncestor(item.children, id, [...ancestors, item]);
      if (found) return found;
    }
  }
  return undefined;
}
