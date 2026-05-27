import { calcShortageQty } from '../shared/utils';
import type { StockWarnItem } from './types';

export function normalizeWarn(row: Record<string, unknown>): StockWarnItem {
  const availableStock = Number(row.availableStock ?? 0);
  const warnThreshold = Number(row.warnThreshold ?? 0);
  return {
    id: String(row.id ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    availableStock,
    warnThreshold,
    shortageQty: Number(row.shortageQty ?? calcShortageQty(availableStock, warnThreshold)),
    lastReceiptTime: row.lastReceiptTime != null ? String(row.lastReceiptTime) : undefined,
  };
}
