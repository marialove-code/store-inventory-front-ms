import type { PageParams } from './global';

/** 门店商品 */
export interface ShopProduct {
  id: string;
  productName: string;
  costPrice?: number;
  salePrice: number;
  stock: number;
  source?: string;
  createTime?: string;
  updateTime?: string;
}

/** 商品下拉选项（销售开单用） */
export interface ShopProductOption {
  id: string;
  productName: string;
  costPrice?: number;
  salePrice: number;
  stock: number;
}

/** 商品列表查询 */
export interface ShopProductListParams extends PageParams {
  keyword?: string;
}

/** 新增商品 */
export interface ShopProductCreateDto {
  productName: string;
  costPrice?: number;
  salePrice: number;
  stock: number;
  source?: string;
}

/** 编辑商品（仅售价） */
export interface ShopProductUpdateDto {
  salePrice: number;
}

/** 销售开单提交 */
export interface ShopSaleCreateDto {
  productId: string;
  quantity: number;
}

/** 销售记录 */
export interface ShopSaleRecord {
  id: string;
  productName: string;
  quantity: number;
  salePrice: number;
  totalAmount: number;
  profit: number;
  saleTime: string;
}

/** 销售记录查询 */
export type ShopRecordTimeFilter = 'today' | 'week' | 'all';

export interface ShopRecordListParams extends PageParams {
  timeFilter?: ShopRecordTimeFilter;
}
