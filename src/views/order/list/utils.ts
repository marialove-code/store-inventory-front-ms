import type { OrderItem } from './types';

export function normalizeOrder(row: Record<string, unknown>): OrderItem {
  return {
    id: String(row.id ?? ''),
    orderNo: String(row.orderNo ?? ''),
    userId: row.userId != null ? String(row.userId) : undefined,
    userName: String(row.userName ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    buyQty: Number(row.buyQty ?? 0),
    orderAmount: Number(row.orderAmount ?? 0),
    orderStatus: String(row.orderStatus ?? ''),
    logisticsNo: row.logisticsNo != null ? String(row.logisticsNo) : undefined,
    remark: row.remark != null ? String(row.remark) : undefined,
    createTime: String(row.createTime ?? ''),
  };
}
