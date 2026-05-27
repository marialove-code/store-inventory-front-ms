import type { StockListItem } from './types';

export function normalizeStockList(row: Record<string, unknown>): StockListItem {
  return {
    id: String(row.id ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    categoryName: row.categoryName != null ? String(row.categoryName) : undefined,
    availableStock: Number(row.availableStock ?? 0),
    lockStock: Number(row.lockStock ?? 0),
    warnThreshold: Number(row.warnThreshold ?? 0),
    stockStatus: row.stockStatus != null ? String(row.stockStatus) : undefined,
  };
}
