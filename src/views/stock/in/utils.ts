import type { StockReceiptItem } from './types';

export function normalizeReceipt(row: Record<string, unknown>): StockReceiptItem {
  return {
    id: String(row.id ?? ''),
    receiptNo: String(row.receiptNo ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    receiptQty: Number(row.receiptQty ?? 0),
    operator: row.operator != null ? String(row.operator) : undefined,
    createTime: String(row.createTime ?? ''),
    remark: row.remark != null ? String(row.remark) : undefined,
  };
}
