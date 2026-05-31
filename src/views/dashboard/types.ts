/** 顶部统计卡片 */
export interface DashboardStatItem {
  key: string;
  title: string;
  value: number | string;
  suffix?: string;
  /** 较昨日等环比文案 */
  ringCompare?: string;
  /** 预警类红色强调 */
  danger?: boolean;
  /** 以 ¥ 前缀展示金额 */
  currency?: boolean;
}

export interface SalesTrendPoint {
  date: string;
  amount: number;
}

export interface CategoryStockItem {
  categoryName: string;
  value: number;
}

export interface HotProductItem {
  goodsName: string;
  salesQty: number;
}

/** 待办事项（可跳转） */
export interface DashboardTodoItem {
  id: string;
  title: string;
  count: number;
  statusLabel: string;
  statusColor: string;
  path: string;
  icon: string;
}

/** AI 洞察摘要 */
export interface AiInsightSummary {
  healthScore: number;
  replenishCount: number;
  slowMovingCount: number;
  suggestion: string;
  analysisPath?: string;
}

/** 运营概览卡片 */
export interface OpsOverviewItem {
  key: string;
  title: string;
  status?: string;
  statusType?: 'success' | 'warning' | 'error';
  metricLabel: string;
  metricValue: string;
  path?: string;
}
