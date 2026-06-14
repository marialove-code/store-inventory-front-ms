import type { PageParams } from './global';

/** 门店商品 */
export interface ShopProduct {
  id: string;
  productName: string;
  costPrice?: number;
  salePrice: number;
  stock: number;
  factory?: string;
  factoryContact?: string;
  remark?: string;
  createTime?: string;
  updateTime?: string;
}

/** 商品下拉选项（与销售开单用，字段与 ShopProduct 一致） */
export type ShopProductOption = ShopProduct;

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
  factory?: string;
  factoryContact?: string;
  remark?: string;
}

/** 编辑商品（全字段） */
export interface ShopProductUpdateDto {
  productName: string;
  stock: number;
  salePrice: number;
  costPrice?: number;
  factory?: string;
  factoryContact?: string;
  remark?: string;
}

/** 商品库存金额汇总 */
export interface ShopProductStats {
  totalCostAmount: number;
  totalSaleAmount: number;
}

/** 销售开单提交 */
export interface ShopSaleCreateDto {
  productId: string;
  quantity: number;
  /** 销售单价，不传则使用商品默认售价 */
  salePrice?: number;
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

/** 销售流水查询 */
export interface ShopRecordListParams extends PageParams {
  timeFilter?: ShopRecordTimeFilter;
  /** 商品名称模糊搜索 */
  keyword?: string;
  /** 售卖年份 */
  saleYear?: number;
  /** 售卖月份 1-12 */
  saleMonth?: number;
  /** 售卖日 1-31 */
  saleDay?: number;
}

/** 销售营收统计 */
export interface ShopSaleStats {
  todayRevenue: number;
  monthRevenue: number;
}

/** 门店看板 - 畅销 TOP */
export interface ShopDashboardHotItemVo {
  productName: string;
  saleCount: number;
}

/** 门店看板 - 库存预警商品 */
export interface ShopDashboardStockWarnVo {
  id?: string;
  productName: string;
  productCode?: string;
  spec?: string;
  stock?: number;
  stockWarn?: number;
  costPrice?: number;
  salePrice?: number;
}

/** 门店看板聚合数据 GET /shop/dashboard/overview */
export interface ShopDashboardOverviewVo {
  todaySaleAmount: number;
  todayProfit: number;
  todayOrderCount: number;
  todaySaleQty: number;
  monthSaleAmount: number;
  quarterSaleAmount: number;
  yearSaleAmount: number;
  hotTop5: ShopDashboardHotItemVo[];
  stockWarnList: ShopDashboardStockWarnVo[];
}

export interface ShopDashboardOverviewParams {
  year?: number;
}
