import type { Dayjs } from 'dayjs';
import type { StockReceiptVo } from '@/api';

export type StockReceiptItem = StockReceiptVo;

export interface StockReceiptSearchParams {
  receiptNo: string;
  goodsName: string;
  timeRange?: [Dayjs, Dayjs] | null;
}

export const initialStockReceiptSearchParams: StockReceiptSearchParams = {
  receiptNo: '',
  goodsName: '',
  timeRange: null,
};

export interface GoodsOption {
  label: string;
  value: string;
  goodsName: string;
}
