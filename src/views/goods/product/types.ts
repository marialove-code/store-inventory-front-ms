/**
 * 商品实体（对应表 goods_product，接口字段小驼峰）
 * @see main_image → mainImage, actual_sale_price → actualSalePrice 等
 */
export interface Product {
  id: string;
  mainImage?: string;
  /** 库表 images 为 JSON 数组字符串，接口层解析为 string[] */
  images?: string[];
  productName: string;
  specModel?: string;
  productCode?: string;
  categoryId: string;
  categoryName?: string;
  brandId?: string;
  brandName?: string;
  supplierName?: string;
  manufacturer?: string;
  unit?: string;
  costPrice?: number;
  salePrice: number;
  actualSalePrice?: number;
  stock?: number;
  stockWarn?: number;
  showcasePosition?: string;
  shelfStatus: number;
  sort?: number;
  createTime?: string;
  updateTime?: string;
}

export interface CategoryTreeNode {
  title: string;
  value: string;
  key: string;
  children?: CategoryTreeNode[];
}

export interface BrandOption {
  id: string;
  brandName: string;
}

/** 商品列表筛选条件 */
export interface ProductSearchParams {
  keyword: string;
  categoryId?: string;
  brandId?: string;
  shelfStatus?: number;
  minPrice?: number;
  maxPrice?: number;
  productCode: string;
}

export const initialProductSearchParams = (): ProductSearchParams => ({
  keyword: '',
  categoryId: undefined,
  brandId: undefined,
  shelfStatus: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  productCode: '',
});
