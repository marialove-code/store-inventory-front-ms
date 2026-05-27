/** 商品分类实体 */
export interface ProductCategory {
  id: string;
  parentId: string;
  categoryName: string;
  sort: number;
  status: number;
  remark?: string;
  createTime?: string;
  children?: ProductCategory[];
}

export type CategoryTreeNode = ProductCategory;
