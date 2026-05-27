import type { Dayjs } from 'dayjs';
import type { StockFlowVo } from '@/api';

export type StockFlowItem = StockFlowVo;

export interface StockFlowSearchParams {
  goodsName: string;
  operateType?: string;
  timeRange?: [Dayjs, Dayjs] | null;
}

export const initialStockFlowSearchParams: StockFlowSearchParams = {
  goodsName: '',
  operateType: undefined,
  timeRange: null,
};
