import type { Dayjs } from 'dayjs';
import type { OrderVo } from '@/api';

export type DeliverOrderItem = OrderVo;

export interface DeliverSearchParams {
  orderNo: string;
  timeRange?: [Dayjs, Dayjs] | null;
}

export const initialDeliverSearchParams: DeliverSearchParams = {
  orderNo: '',
  timeRange: null,
};
