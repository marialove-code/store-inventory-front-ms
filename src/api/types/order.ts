import type { PageParams } from './global';

/** 订单 */
export interface OrderVo {
  id: string;
  orderNo: string;
  userId?: string;
  userName: string;
  goodsId?: string;
  goodsName: string;
  buyQty: number;
  orderAmount: number;
  orderStatus: string;
  logisticsNo?: string;
  remark?: string;
  createTime: string;
}

export interface OrderQuery extends PageParams {
  orderNo?: string;
  goodsName?: string;
  orderStatus?: string;
  startTime?: string;
  endTime?: string;
}

export interface OrderCreatePayload {
  userName: string;
  goodsId?: string;
  goodsName: string;
  buyQty: number;
  orderAmount?: number;
  remark?: string;
}

/** 发货（已支付订单） */
export interface OrderDeliverQuery extends PageParams {
  orderNo?: string;
  startTime?: string;
  endTime?: string;
}

export interface OrderDeliverPayload {
  logisticsNo: string;
  remark?: string;
}

/** 退款 */
export interface OrderRefundVo {
  id: string;
  orderId?: string;
  orderNo: string;
  userName: string;
  goodsName: string;
  refundAmount: number;
  refundStatus: string;
  applyTime: string;
  auditRemark?: string;
}

export interface OrderRefundQuery extends PageParams {
  orderNo?: string;
  refundStatus?: string;
  startTime?: string;
  endTime?: string;
}

export interface OrderRefundAuditPayload {
  remark?: string;
}
