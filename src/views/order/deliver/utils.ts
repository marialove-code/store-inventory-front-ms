import { normalizeOrderStatus } from '../shared/utils';
import type { DeliverOrderItem } from './types';

export function normalizeDeliverOrder(row: Record<string, unknown>): DeliverOrderItem {
  const r = row as Record<string, unknown>;
  const statusName =
    r.statusName != null || r.status_name != null ? String(r.statusName ?? r.status_name) : undefined;
  return {
    id: String(row.id ?? ''),
    orderNo: String(row.orderNo ?? ''),
    userId: row.userId != null ? String(row.userId) : undefined,
    userName: String(row.userName ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    buyQty: Number(row.buyQty ?? 0),
    orderAmount: Number(row.orderAmount ?? 0),
    orderStatus: normalizeOrderStatus(r.orderStatus ?? r.order_status ?? r.status, statusName),
    logisticsNo: row.logisticsNo != null ? String(row.logisticsNo) : undefined,
    remark: row.remark != null ? String(row.remark) : undefined,
    createTime: String(row.createTime ?? ''),
  };
}
