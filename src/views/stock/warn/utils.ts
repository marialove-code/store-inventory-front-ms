import { calcShortageQty } from '../shared/utils';
import type { StockWarnItem } from './types';

export function normalizeWarn(row: Record<string, unknown>): StockWarnItem {
  const r = row as Record<string, unknown>;
  const stock = Number(row.stock ?? 0);
  const stockWarn = Number(row.stockWarn ?? 0);
  const goodsIdRaw = r.goodsId ?? r.goods_id ?? r.productId ?? r.product_id;
  const goodsNameRaw = r.goodsName ?? r.goods_name ?? r.productName ?? r.product_name;
  return {
    id: String(row.id ?? ''),
    goodsId: goodsIdRaw != null && goodsIdRaw !== '' ? String(goodsIdRaw) : undefined,
    goodsName: String(goodsNameRaw ?? ''),
    stock,
    stockWarn,
    shortageQty: Number(row.shortageQty ?? calcShortageQty(stock, stockWarn)),
    lastReceiptTime: row.lastReceiptTime != null ? String(row.lastReceiptTime) : undefined,
  };
}
