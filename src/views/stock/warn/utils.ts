import { calcShortageQty } from '../shared/utils';
import type { StockWarnItem } from './types';

export function normalizeWarn(row: Record<string, unknown>): StockWarnItem {
  const stock = Number(row.stock ?? 0);
  const stockWarn = Number(row.stockWarn ?? 0);
  return {
    id: String(row.id ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    stock,
    stockWarn,
    shortageQty: Number(row.shortageQty ?? calcShortageQty(stock, stockWarn)),
    lastReceiptTime: row.lastReceiptTime != null ? String(row.lastReceiptTime) : undefined,
  };
}
