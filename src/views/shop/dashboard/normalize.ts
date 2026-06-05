import type {
  ShopDashboardOverviewVo,
  ShopDashboardStockWarnVo,
} from '@/api/types/shop';
import type { KeeperHotItem, KeeperProduct, KeeperTodayStats } from '../shared/types';
import { DEFAULT_STOCK_WARN } from '../shared/utils';

const emptyTodayStats: KeeperTodayStats = {
  revenue: 0,
  orderCount: 0,
  totalQty: 0,
};

function normalizeStockWarnItem(row: ShopDashboardStockWarnVo, index: number): KeeperProduct {
  return {
    id: String(row.id ?? `warn-${index}`),
    productName: row.productName,
    productCode: row.productCode?.trim() || '—',
    spec: row.spec?.trim() || '—',
    costPrice: Number(row.costPrice) || 0,
    salePrice: Number(row.salePrice) || 0,
    stock: Number(row.stock) || 0,
    stockWarn: Number(row.stockWarn) || DEFAULT_STOCK_WARN,
  };
}

export function normalizeDashboardOverview(data?: ShopDashboardOverviewVo | null) {
  if (!data) {
    return {
      todayStats: emptyTodayStats,
      todayProfit: 0,
      monthRevenue: 0,
      quarterRevenue: 0,
      yearRevenue: 0,
      hotTop5: [] as KeeperHotItem[],
      warnProducts: [] as KeeperProduct[],
    };
  }

  return {
    todayStats: {
      revenue: Number(data.todaySaleAmount) || 0,
      orderCount: Number(data.todayOrderCount) || 0,
      totalQty: Number(data.todaySaleQty) || 0,
    },
    todayProfit: Number(data.todayProfit) || 0,
    monthRevenue: Number(data.monthSaleAmount) || 0,
    quarterRevenue: Number(data.quarterSaleAmount) || 0,
    yearRevenue: Number(data.yearSaleAmount) || 0,
    hotTop5: (data.hotTop5 || []).map((item, index) => ({
      rank: index + 1,
      productName: item.productName,
      salesQty: Number(item.saleCount) || 0,
    })),
    warnProducts: (data.stockWarnList || []).map(normalizeStockWarnItem),
  };
}
