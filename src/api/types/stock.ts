import type { PageParams } from './global';

/** 库存列表行 */
export interface StockListVo {
  id: string;
  goodsId?: string;
  goodsName: string;
  categoryName?: string;
  stock: number;
  lockStock: number;
  stockWarn: number;
  stockStatus?: number;
  createTime?: string;
}

export interface StockListQuery extends PageParams {
  goodsName?: string;
  categoryName?: string;
  stockStatus?: number;
}

/** 编辑库存 / 预警阈值（对应后端 StockWarnDTO） */
export interface StockWarnPayload {
  stock: number;
  stockWarn: number;
}

/** 入库单 */
export interface StockReceiptVo {
  id: string;
  receiptNo: string;
  goodsId?: string;
  goodsName: string;
  receiptQty: number;
  operator?: string;
  createTime: string;
  remark?: string;
}

export interface StockReceiptQuery extends PageParams {
  receiptNo?: string;
  goodsName?: string;
  startTime?: string;
  endTime?: string;
}

export interface StockReceiptPayload {
  goodsId?: string;
  goodsName: string;
  receiptQty: number;
  remark?: string;
}

/** 出库单 */
export interface StockOutboundVo {
  id: string;
  outboundNo: string;
  goodsId?: string;
  goodsName: string;
  outboundQty: number;
  operator?: string;
  createTime: string;
  remark?: string;
}

export interface StockOutboundQuery extends PageParams {
  outboundNo?: string;
  goodsName?: string;
  startTime?: string;
  endTime?: string;
}

export interface StockOutboundPayload {
  goodsId?: string;
  goodsName: string;
  outboundQty: number;
  remark?: string;
}

/** 库存预警 */
export interface StockWarnVo {
  id: string;
  goodsId?: string;
  goodsName: string;
  categoryName?: string;
  stock: number;
  stockWarn: number;
  shortageQty: number;
  lastReceiptTime?: string;
}

export interface StockWarnQuery extends PageParams {
  goodsName?: string;
}

/** 库存流水 */
export interface StockFlowVo {
  id: string;
  goodsId?: string;
  goodsName: string;
  beforeStock: number;
  changeStock: number;
  afterStock: number;
  operateType: string;
  operator?: string;
  createTime: string;
  bizNo?: string;
  remark?: string;
}

export interface StockFlowQuery extends PageParams {
  goodsName?: string;
  operateType?: string;
  startTime?: string;
  endTime?: string;
}
