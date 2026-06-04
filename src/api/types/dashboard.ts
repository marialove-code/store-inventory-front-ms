/** 首页工作台 GET /dashboard/index */

export interface DashboardStatsVo {
  todaySales?: number;
  todaySalesRatio?: number;
  todayOrders?: number;
  todayOrdersRatio?: number;
  totalStock?: number;
  warnStockCount?: number;
}

export interface DashboardSalesTrendPoint {
  date: string;
  amount: number;
}

export interface DashboardHotProductVo {
  goodsName: string;
  salesNum: number;
}

export interface DashboardCategoryRatioVo {
  categoryName: string;
  value: number;
}

export interface DashboardMonitorVo {
  redisStatus?: string;
  redisMemoryUsage?: number;
  onlineUserCount?: number;
  todayApiCount?: number;
}

export interface DashboardIndexVo {
  stats?: DashboardStatsVo;
  salesTrend?: DashboardSalesTrendPoint[];
  hotTop5?: DashboardHotProductVo[];
  categoryRatio?: DashboardCategoryRatioVo[];
  monitor?: DashboardMonitorVo;
}

export type DashboardPeriod = '7d' | '30d' | '90d';
