import { numOrUndef } from '@/views/goods/product/utils';
import { normalizeOrderStatus } from '../shared/utils';
import type { OrderItem } from './types';

/** 订单金额 = 售价 × 购买数量 */
export function calcOrderAmount(salePrice: number, buyQty: number) {
  return Number((salePrice * buyQty).toFixed(2));
}

export function normalizeOrder(row: Record<string, unknown>): OrderItem {
  const r = row as Record<string, unknown>;
  return {
    id: String(row.id ?? ''),
    orderNo: String(row.orderNo ?? ''),
    userId: row.userId != null ? String(row.userId) : undefined,
    userName: String(row.userName ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    costPrice: numOrUndef(r.costPrice ?? r.cost_price),
    salePrice: numOrUndef(r.salePrice ?? r.sale_price),
    buyQty: Number(row.buyQty ?? 0),
    orderAmount: Number(row.orderAmount ?? 0),
    statusName:
      r.statusName != null || r.status_name != null
        ? String(r.statusName ?? r.status_name)
        : undefined,
    orderStatus: normalizeOrderStatus(
      r.orderStatus ?? r.order_status ?? r.status,
      r.statusName != null || r.status_name != null ? String(r.statusName ?? r.status_name) : undefined
    ),
    logisticsNo: row.logisticsNo != null ? String(row.logisticsNo) : undefined,
    remark: row.remark != null ? String(row.remark) : undefined,
    createTime: String(row.createTime ?? ''),
  };
}
