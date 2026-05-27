import type { StockListVo } from '@/api';

export type StockListItem = StockListVo;

export interface StockListSearchParams {
  goodsName: string;
  categoryName: string;
  stockStatus?: string;
}

export const initialStockListSearchParams: StockListSearchParams = {
  goodsName: '',
  categoryName: '',
  stockStatus: undefined,
};
