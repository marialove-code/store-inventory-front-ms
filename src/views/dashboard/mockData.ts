import type {
  AiInsightSummary,
  CategoryStockItem,
  DashboardStatItem,
  DashboardTodoItem,
  HotProductItem,
  OpsOverviewItem,
  SalesTrendPoint,
} from './types';

export const mockStatCards: DashboardStatItem[] = [
  {
    key: 'todaySales',
    title: '今日销售额',
    value: 286580,
    ringCompare: '较昨日 ↑12.6%',
    currency: true,
  },
  {
    key: 'todayOrders',
    title: '今日订单数',
    value: 142,
    suffix: '单',
    ringCompare: '较昨日 ↑8.4%',
  },
  {
    key: 'stockTotal',
    title: '当前库存总量',
    value: 42860,
    suffix: '件',
    ringCompare: '较昨日 ↓2.3%',
  },
  {
    key: 'warnCount',
    title: '库存预警商品',
    value: 37,
    suffix: '个',
    ringCompare: '较昨日 ↑5.1%',
    danger: true,
  },
];

export const mockAiInsight: AiInsightSummary = {
  healthScore: 78,
  replenishCount: 3,
  slowMovingCount: 12,
  suggestion: '建议优先关注库存预警商品',
  analysisPath: '/stock/warn',
};

export const mockOpsOverview: OpsOverviewItem[] = [
  {
    key: 'redis',
    title: 'Redis 状态',
    status: '正常',
    statusType: 'success',
    metricLabel: '内存使用',
    metricValue: '62%',
    path: '/monitor/redis',
  },
  {
    key: 'online',
    title: '在线用户',
    metricLabel: '当前在线',
    metricValue: '12 人',
    path: '/system/online',
  },
  {
    key: 'api',
    title: '接口调用量',
    metricLabel: '今日调用',
    metricValue: '18,426 次',
    path: '/monitor/api',
  },
];

export const mockSalesTrend7d: SalesTrendPoint[] = [
  { date: '05-25', amount: 32800 },
  { date: '05-26', amount: 35200 },
  { date: '05-27', amount: 30100 },
  { date: '05-28', amount: 38900 },
  { date: '05-29', amount: 41600 },
  { date: '05-30', amount: 37800 },
  { date: '05-31', amount: 43200 },
];

/** 生成模拟销售趋势（按天数） */
function buildSalesTrend(days: number): SalesTrendPoint[] {
  const base = 28000;
  const result: SalesTrendPoint[] = [];
  const now = new Date(2026, 4, 31);
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const label =
      days <= 7
        ? `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
        : days <= 30
          ? `${d.getMonth() + 1}/${d.getDate()}`
          : `${d.getMonth() + 1}月`;
    const wave = Math.sin(i * 0.45) * 6000 + Math.cos(i * 0.18) * 3200;
    result.push({ date: label, amount: Math.round(base + wave + (days - i) * 180) });
  }
  return result;
}

export const mockSalesTrend30d = buildSalesTrend(30);
export const mockSalesTrend90d = buildSalesTrend(90);

export const mockCategoryStock: CategoryStockItem[] = [
  { categoryName: '机油滤芯', value: 28 },
  { categoryName: '轮胎轮毂', value: 22 },
  { categoryName: '液压件', value: 18 },
  { categoryName: '电气件', value: 15 },
  { categoryName: '属具叉臂', value: 10 },
  { categoryName: '其他', value: 7 },
];

export const mockHotProductsTop5: HotProductItem[] = [
  { goodsName: '全合成机油 5W-30', salesQty: 186 },
  { goodsName: '实心胎 650-10', salesQty: 162 },
  { goodsName: '机油滤芯 LF-01', salesQty: 148 },
  { goodsName: '多路阀片组件', salesQty: 132 },
  { goodsName: '刹车蹄片套装', salesQty: 118 },
];

export const mockTodoItems: DashboardTodoItem[] = [
  {
    id: 'delivery',
    title: '待发货订单',
    count: 23,
    statusLabel: '待处理',
    statusColor: 'processing',
    path: '/order/delivery',
    icon: 'delivery',
  },
  {
    id: 'pay',
    title: '待支付订单',
    count: 18,
    statusLabel: '待支付',
    statusColor: 'default',
    path: '/order/list',
    icon: 'pay',
  },
  {
    id: 'refund',
    title: '待退款审核',
    count: 12,
    statusLabel: '待审核',
    statusColor: 'warning',
    path: '/order/refund',
    icon: 'refund',
  },
  {
    id: 'warn',
    title: '库存预警',
    count: 37,
    statusLabel: '风险',
    statusColor: 'error',
    path: '/stock/warn',
    icon: 'warn',
  },
];
