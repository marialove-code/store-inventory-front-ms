import type { OrderRefundVo, OrderVo } from '@/api/types/order';
import type {
  StockFlowVo,
  StockListVo,
  StockOutboundVo,
  StockReceiptVo,
} from '@/api/types/stock';
import { initialDemoOrders, initialDemoRefunds } from './data/orders';
import {
  buildWarnFromStock,
  initialDemoFlows,
  initialDemoOutbounds,
  initialDemoReceipts,
  initialDemoStockList,
} from './data/stock';
import { STOCK_STATUS } from '@/views/stock/shared/constants';

let orderSeq = 100;
let receiptSeq = 100;
let outboundSeq = 100;
let flowSeq = 100;

export const demoStore = {
  orders: [...initialDemoOrders] as OrderVo[],
  refunds: [...initialDemoRefunds] as OrderRefundVo[],
  stockList: [...initialDemoStockList] as StockListVo[],
  receipts: [...initialDemoReceipts] as StockReceiptVo[],
  outbounds: [...initialDemoOutbounds] as StockOutboundVo[],
  flows: [...initialDemoFlows] as StockFlowVo[],

  nextOrderNo() {
    orderSeq += 1;
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `SO-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${orderSeq}`;
  },
  nextReceiptNo() {
    receiptSeq += 1;
    return `RK-20260525-${String(receiptSeq).padStart(3, '0')}`;
  },
  nextOutboundNo() {
    outboundSeq += 1;
    return `CK-20260525-${String(outboundSeq).padStart(3, '0')}`;
  },
  nextFlowId() {
    flowSeq += 1;
    return `f${flowSeq}`;
  },

  getWarnList() {
    return buildWarnFromStock(this.stockList);
  },

  findStockByGoodsId(goodsId?: string) {
    return this.stockList.find((s) => s.goodsId === goodsId);
  },

  syncStockStatus(item: StockListVo) {
    if (item.stock <= 0) {
      item.stockStatus = STOCK_STATUS.OUT_OF_STOCK;
    } else if (item.stock <= item.stockWarn) {
      item.stockStatus = STOCK_STATUS.WARN;
    } else {
      item.stockStatus = STOCK_STATUS.NORMAL;
    }
  },
};
