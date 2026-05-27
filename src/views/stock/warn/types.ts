import type { StockWarnVo } from '@/api';

export type StockWarnItem = StockWarnVo;

export interface StockWarnSearchParams {
  goodsName: string;
}

export const initialStockWarnSearchParams: StockWarnSearchParams = {
  goodsName: '',
};
