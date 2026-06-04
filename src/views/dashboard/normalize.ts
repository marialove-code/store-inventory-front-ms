import type {
  DashboardCategoryRatioVo,
  DashboardHotProductVo,
  DashboardIndexVo,
  DashboardMonitorVo,
  DashboardStatsVo,
} from '@/api/types/dashboard';
import type {
  CategoryStockItem,
  DashboardStatItem,
  DashboardTodoItem,
  HotProductItem,
  OpsOverviewItem,
  SalesTrendPoint,
} from './types';
import { mockTodoItems } from './mockData';

/** 环比文案：较昨日 ↑12.5% */
export function formatRatioCompare(ratio?: number | null): string | undefined {
  if (ratio == null || Number.isNaN(Number(ratio))) return undefined;
  const n = Number(ratio);
  const arrow = n >= 0 ? '↑' : '↓';
  return `较昨日 ${arrow}${Math.abs(n).toFixed(1)}%`;
}

function toRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

export function normalizeDashboardStats(raw: unknown): DashboardStatsVo {
  const r = toRecord(raw);
  return {
    todaySales: r.todaySales != null ? Number(r.todaySales) : undefined,
    todaySalesRatio: r.todaySalesRatio != null ? Number(r.todaySalesRatio) : undefined,
    todayOrders: r.todayOrders != null ? Number(r.todayOrders) : undefined,
    todayOrdersRatio: r.todayOrdersRatio != null ? Number(r.todayOrdersRatio) : undefined,
    totalStock: r.totalStock != null ? Number(r.totalStock) : undefined,
    warnStockCount: r.warnStockCount != null ? Number(r.warnStockCount) : undefined,
  };
}

export function statsToStatCards(stats: DashboardStatsVo): DashboardStatItem[] {
  return [
    {
      key: 'todaySales',
      title: '今日销售额',
      value: stats.todaySales ?? 0,
      ringCompare: formatRatioCompare(stats.todaySalesRatio),
      currency: true,
    },
    {
      key: 'todayOrders',
      title: '今日订单数',
      value: stats.todayOrders ?? 0,
      suffix: '单',
      ringCompare: formatRatioCompare(stats.todayOrdersRatio),
    },
    {
      key: 'stockTotal',
      title: '当前库存总量',
      value: stats.totalStock ?? 0,
      suffix: '件',
    },
    {
      key: 'warnCount',
      title: '库存预警商品',
      value: stats.warnStockCount ?? 0,
      suffix: '个',
      danger: true,
    },
  ];
}

export function normalizeSalesTrend(list: unknown): SalesTrendPoint[] {
  if (!Array.isArray(list)) return [];
  return list.map((item) => {
    const r = toRecord(item);
    return {
      date: String(r.date ?? ''),
      amount: Number(r.amount ?? 0),
    };
  });
}

export function normalizeHotTop5(list: unknown): HotProductItem[] {
  if (!Array.isArray(list)) return [];
  return list.map((item) => {
    const r = toRecord(item);
    return {
      goodsName: String(r.goodsName ?? ''),
      salesQty: Number(r.salesNum ?? r.salesQty ?? 0),
    };
  });
}

export function normalizeCategoryRatio(list: unknown): CategoryStockItem[] {
  if (!Array.isArray(list)) return [];
  return list.map((item) => {
    const r = toRecord(item);
    return {
      categoryName: String(r.categoryName ?? ''),
      value: Number(r.value ?? 0),
    };
  });
}

export function monitorToOpsOverview(monitor: DashboardMonitorVo): OpsOverviewItem[] {
  const redisOk = monitor.redisStatus === '正常';
  return [
    {
      key: 'redis',
      title: 'Redis 状态',
      status: monitor.redisStatus ?? '-',
      statusType: redisOk ? 'success' : 'warning',
      metricLabel: '内存使用',
      metricValue:
        monitor.redisMemoryUsage != null ? `${monitor.redisMemoryUsage}%` : '-',
      path: '/monitor/redis',
    },
    {
      key: 'online',
      title: '在线用户',
      metricLabel: '当前在线',
      metricValue:
        monitor.onlineUserCount != null ? `${monitor.onlineUserCount} 人` : '-',
      path: '/system/online',
    },
    {
      key: 'api',
      title: '接口调用量',
      metricLabel: '今日调用',
      metricValue:
        monitor.todayApiCount != null
          ? `${Number(monitor.todayApiCount).toLocaleString('zh-CN')} 次`
          : '-',
      path: '/monitor/api',
    },
  ];
}

/** 待办：接口未提供的项用 mock；预警数用接口 stats；待退款审核为 mock */
export function buildTodoList(warnStockCount?: number): DashboardTodoItem[] {
  return mockTodoItems.map((item) =>
    item.id === 'warn' && warnStockCount != null
      ? { ...item, count: warnStockCount }
      : item
  );
}

export function normalizeDashboardIndex(raw: unknown): {
  stats: DashboardStatsVo;
  salesTrend: SalesTrendPoint[];
  hotTop5: HotProductItem[];
  categoryRatio: CategoryStockItem[];
  monitor: DashboardMonitorVo;
} {
  const r = toRecord(raw);
  const stats = normalizeDashboardStats(r.stats);
  const monitor = toRecord(r.monitor) as DashboardMonitorVo;

  return {
    stats,
    salesTrend: normalizeSalesTrend(r.salesTrend),
    hotTop5: normalizeHotTop5(r.hotTop5),
    categoryRatio: normalizeCategoryRatio(r.categoryRatio),
    monitor: {
      redisStatus: monitor.redisStatus != null ? String(monitor.redisStatus) : undefined,
      redisMemoryUsage:
        monitor.redisMemoryUsage != null ? Number(monitor.redisMemoryUsage) : undefined,
      onlineUserCount:
        monitor.onlineUserCount != null ? Number(monitor.onlineUserCount) : undefined,
      todayApiCount:
        monitor.todayApiCount != null ? Number(monitor.todayApiCount) : undefined,
    },
  };
}
