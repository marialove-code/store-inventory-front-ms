import type { StockOutboundItem } from './types';

export function normalizeOutbound(row: Record<string, unknown>): StockOutboundItem {
  return {
    id: String(row.id ?? ''),
    outboundNo: String(row.outboundNo ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    outboundQty: Number(row.outboundQty ?? 0),
    operator: row.operator != null ? String(row.operator) : undefined,
    createTime: String(row.createTime ?? ''),
    remark: row.remark != null ? String(row.remark) : undefined,
  };
}
