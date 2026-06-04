import dayjs from 'dayjs';
import quarterOfYear from 'dayjs/plugin/quarterOfYear';
import type { KeeperProduct, KeeperSaleRecord, KeeperTodayStats, KeeperHotItem } from './types';

dayjs.extend(quarterOfYear);

export const DEFAULT_STOCK_WARN = 10;

export function formatMoney(value: number) {
  return `¥${value.toFixed(2)}`;
}

export function formatSaleDate(value: string) {
  return dayjs(value).format('YYYY-MM-DD HH:mm');
}

export function calcTodayStats(records: KeeperSaleRecord[]): KeeperTodayStats {
  const today = dayjs().format('YYYY-MM-DD');
  const list = records.filter((r) => r.saleTime.startsWith(today));
  return {
    revenue: list.reduce((s, r) => s + r.totalAmount, 0),
    orderCount: list.length,
    totalQty: list.reduce((s, r) => s + r.quantity, 0),
  };
}

/** 今日利润 = 今日销售额 − 对应商品进货成本 */
export function calcTodayProfit(records: KeeperSaleRecord[], products: KeeperProduct[]) {
  const today = dayjs().format('YYYY-MM-DD');
  const costMap = new Map(products.map((p) => [p.id, p.costPrice]));
  return records
    .filter((r) => r.saleTime.startsWith(today))
    .reduce((sum, r) => {
      const unitCost = costMap.get(r.productId) ?? 0;
      return sum + (r.totalAmount - unitCost * r.quantity);
    }, 0);
}

export function calcMonthRevenue(records: KeeperSaleRecord[], base = dayjs()) {
  const start = base.startOf('month');
  const end = base.endOf('month');
  return sumRecordsInRange(records, start, end);
}

export function calcQuarterRevenue(records: KeeperSaleRecord[], base = dayjs()) {
  const start = base.startOf('quarter');
  const end = base.endOf('quarter');
  return sumRecordsInRange(records, start, end);
}

export function calcYearRevenue(records: KeeperSaleRecord[], year: number) {
  const start = dayjs(`${year}-01-01`).startOf('day');
  const end = dayjs(`${year}-12-31`).endOf('day');
  return sumRecordsInRange(records, start, end);
}

function sumRecordsInRange(
  records: KeeperSaleRecord[],
  start: dayjs.Dayjs,
  end: dayjs.Dayjs
) {
  return records
    .filter((r) => {
      const t = dayjs(r.saleTime);
      return !t.isBefore(start) && !t.isAfter(end);
    })
    .reduce((s, r) => s + r.totalAmount, 0);
}

export function calcHotTop5(records: KeeperSaleRecord[]): KeeperHotItem[] {
  const map = new Map<string, number>();
  records.forEach((r) => {
    map.set(r.productName, (map.get(r.productName) ?? 0) + r.quantity);
  });
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([productName, salesQty], index) => ({
      rank: index + 1,
      productName,
      salesQty,
    }));
}

export function getWarnProducts(products: KeeperProduct[]) {
  return products.filter((p) => p.stock < p.stockWarn);
}

export function getRecentSales(records: KeeperSaleRecord[], limit = 10) {
  return [...records]
    .sort((a, b) => dayjs(b.saleTime).valueOf() - dayjs(a.saleTime).valueOf())
    .slice(0, limit);
}

/** 当月每日营收（折线图） */
export interface KeeperDailyRevenueItem {
  day: number;
  revenue: number;
}

export function calcMonthDailyRevenue(
  records: KeeperSaleRecord[],
  base = dayjs()
): KeeperDailyRevenueItem[] {
  const daysInMonth = base.daysInMonth();
  const result: KeeperDailyRevenueItem[] = [];
  for (let d = 1; d <= daysInMonth; d += 1) {
    const date = base.date(d);
    result.push({
      day: d,
      revenue: sumRecordsInRange(records, date.startOf('day'), date.endOf('day')),
    });
  }
  return result;
}

/** 库存健康统计（饼图：充足 / 不足） */
export interface KeeperStockHealthStats {
  adequateCount: number;
  lowCount: number;
}

export function calcStockHealthStats(products: KeeperProduct[]): KeeperStockHealthStats {
  let adequateCount = 0;
  let lowCount = 0;
  products.forEach((p) => {
    if (p.stock < p.stockWarn) {
      lowCount += 1;
    } else {
      adequateCount += 1;
    }
  });
  return { adequateCount, lowCount };
}

/** 图表内金额标注（精简，避免圆点内文字过长） */
export function formatChartMoney(value: number) {
  if (value >= 10000) {
    return `¥${(value / 10000).toFixed(1)}万`;
  }
  return `¥${Math.round(value)}`;
}

export function filterProductsByKeyword(products: KeeperProduct[], keyword: string) {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return products;
  return products.filter((p) => p.productName.toLowerCase().includes(kw));
}

export function filterRecordsByProductName(records: KeeperSaleRecord[], keyword: string) {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return records;
  return records.filter((r) => r.productName.toLowerCase().includes(kw));
}
