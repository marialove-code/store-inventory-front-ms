import { numOrUndef } from '@/views/goods/product/utils';
import { normalizeOrderStatus } from '../shared/utils';
import type { OrderItem } from './types';

/** 订单金额 = 售价 × 购买数量 */
export function calcOrderAmount(salePrice: number, buyQty: number) {
  return Number((salePrice * buyQty).toFixed(2));
}

export function normalizeOrder(row: Record<string, unknown>): OrderItem {
  const r = row as Record<string, unknown>;
  const statusName =
    r.statusName != null || r.status_name != null ? String(r.statusName ?? r.status_name) : undefined;
  const logistics = r.logisticsNo ?? r.logistics_no;
  return {
    id: String(row.id ?? ''),
    orderNo: String(r.orderNo ?? r.order_no ?? ''),
    userId: r.userId != null || r.user_id != null ? String(r.userId ?? r.user_id) : undefined,
    userName: String(r.userName ?? r.user_name ?? ''),
    goodsId: r.goodsId != null || r.goods_id != null ? String(r.goodsId ?? r.goods_id) : undefined,
    goodsName: String(r.goodsName ?? r.goods_name ?? ''),
    costPrice: numOrUndef(r.costPrice ?? r.cost_price),
    salePrice: numOrUndef(r.salePrice ?? r.sale_price),
    buyQty: Number(r.buyQty ?? r.buy_qty ?? 0),
    orderAmount: Number(r.orderAmount ?? r.order_amount ?? 0),
    statusName,
    orderStatus: normalizeOrderStatus(r.orderStatus ?? r.order_status ?? r.status, statusName),
    logisticsNo: logistics != null ? String(logistics) : undefined,
    remark: r.remark != null ? String(r.remark) : undefined,
    createTime: String(r.createTime ?? r.create_time ?? ''),
  };
}
