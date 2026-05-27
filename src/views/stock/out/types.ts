import type { Dayjs } from 'dayjs';
import type { StockOutboundVo } from '@/api';

export type StockOutboundItem = StockOutboundVo;

export interface StockOutboundSearchParams {
  outboundNo: string;
  goodsName: string;
  timeRange?: [Dayjs, Dayjs] | null;
}

export const initialStockOutboundSearchParams: StockOutboundSearchParams = {
  outboundNo: '',
  goodsName: '',
  timeRange: null,
};

export interface GoodsOption {
  label: string;
  value: string;
  goodsName: string;
}
