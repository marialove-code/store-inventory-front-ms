/** 顶部统计卡片 */
export interface DashboardStatItem {
  key: string;
  title: string;
  value: number | string;
  suffix?: string;
  ringCompare?: string;
  yearCompare?: string;
  extraNote?: string;
}

/** 销售趋势 */
export interface SalesTrendPoint {
  date: string;
  amount: number;
}

/** 分类库存占比 */
export interface CategoryStockItem {
  categoryName: string;
  value: number;
}

/** 热销商品 */
export interface HotProductItem {
  goodsName: string;
  salesQty: number;
}

/** 待办事项 */
export interface TodoItem {
  id: string;
  title: string;
  docType: 'purchase' | 'outbound' | 'return' | 'audit' | 'inventory';
  time: string;
}
