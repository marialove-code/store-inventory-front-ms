import type { StockListItem } from './types';

export function normalizeStockList(row: Record<string, unknown>): StockListItem {
  return {
    id: String(row.id ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    categoryName: row.categoryName != null ? String(row.categoryName) : undefined,
    stock: Number(row.stock ?? 0),
    lockStock: Number(row.lockStock ?? 0),
    stockWarn: Number(row.stockWarn ?? 0),
    stockStatus: row.stockStatus != null ? Number(row.stockStatus) : undefined,
    createTime: row.createTime != null ? String(row.createTime) : undefined,
  };
}
