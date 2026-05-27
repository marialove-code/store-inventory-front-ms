import type { PageParams } from './global';

/** 商品（goods_product） */
export interface GoodsProductVo {
  id: string;
  mainImage?: string;
  images?: string[] | string;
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

export interface GoodsProductListParams extends PageParams {
  keyword?: string;
  categoryId?: string;
  brandId?: string;
  shelfStatus?: number;
  minPrice?: number;
  maxPrice?: number;
  productCode?: string;
  sortField?: string;
  sortOrder?: string;
}

export interface GoodsProductPayload {
  mainImage?: string;
  images?: string[];
  productName: string;
  specModel?: string;
  productCode?: string;
  categoryId: string;
  brandId?: string;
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
}

export interface GoodsCategoryVo {
  id: string;
  parentId: string;
  categoryName: string;
  sort: number;
  status: number;
  remark?: string;
  createTime?: string;
  children?: GoodsCategoryVo[];
}

export interface GoodsBrandVo {
  id: string;
  brandName: string;
  brandCode?: string;
  logo?: string;
  sort: number;
  status: number;
  remark?: string;
  createTime: string;
}

export interface GoodsBrandListParams extends PageParams {
  keyword?: string;
}

export interface GoodsExportParams {
  ids?: string[];
  keyword?: string;
  categoryId?: string;
  brandId?: string;
  shelfStatus?: number;
  minPrice?: number;
  maxPrice?: number;
  productCode?: string;
}
