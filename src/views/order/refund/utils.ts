import type { RefundItem } from './types';

export function normalizeRefund(row: Record<string, unknown>): RefundItem {
  return {
    id: String(row.id ?? ''),
    orderId: row.orderId != null ? String(row.orderId) : undefined,
    orderNo: String(row.orderNo ?? ''),
    userName: String(row.userName ?? ''),
    goodsName: String(row.goodsName ?? ''),
    refundAmount: Number(row.refundAmount ?? 0),
    refundStatus: String(row.refundStatus ?? ''),
    applyTime: String(row.applyTime ?? ''),
    auditRemark: row.auditRemark != null ? String(row.auditRemark) : undefined,
  };
}
