import { normalizeRefundStatus } from '../shared/utils';
import type { RefundItem } from './types';

export function normalizeRefund(row: Record<string, unknown>): RefundItem {
  const r = row as Record<string, unknown>;
  const statusName =
    r.statusName != null || r.status_name != null ? String(r.statusName ?? r.status_name) : undefined;
  return {
    id: String(row.id ?? ''),
    orderId: r.orderId != null || r.order_id != null ? String(r.orderId ?? r.order_id) : undefined,
    orderNo: String(r.orderNo ?? r.order_no ?? ''),
    userName: String(r.userName ?? r.user_name ?? ''),
    goodsName: String(r.goodsName ?? r.goods_name ?? ''),
    refundAmount: Number(r.refundAmount ?? r.refund_amount ?? 0),
    refundStatus: normalizeRefundStatus(
      r.refundStatus ?? r.refund_status ?? r.status,
      statusName
    ),
    statusName,
    applyTime: String(r.applyTime ?? r.apply_time ?? ''),
    auditRemark:
      r.auditRemark != null || r.audit_remark != null
        ? String(r.auditRemark ?? r.audit_remark)
        : undefined,
  };
}
