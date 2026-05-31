import type { PageParams } from './global';

/** 订单 */
export interface OrderVo {
  id: string;
  orderNo: string;
  userId?: string;
  userName: string;
  goodsId?: string;
  goodsName: string;
  /** 进货价（成本价），字段名同商品列表 costPrice */
  costPrice?: number;
  /** 售价，字段名同商品列表 salePrice */
  salePrice?: number;
  buyQty: number;
  orderAmount: number;
  orderStatus: string;
  /** 订单状态展示名（后端返回） */
  statusName?: string;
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
  costPrice?: number;
  salePrice?: number;
  buyQty: number;
  orderAmount?: number;
  remark?: string;
}

/** 发货（已支付订单） */
export interface OrderDeliveryQuery extends PageParams {
  orderNo?: string;
  startTime?: string;
  endTime?: string;
}

export interface OrderDeliveryPayload {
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
  /** 退款状态展示名（后端返回） */
  statusName?: string;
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

export interface OrderRefundCreatePayload {
  orderId: string;
  refundAmount?: number;
  remark?: string;
}
