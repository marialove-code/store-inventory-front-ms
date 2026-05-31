import type { Dayjs } from 'dayjs';
import type { OrderVo } from '@/api';

export type DeliveryOrderItem = OrderVo;

export interface DeliverySearchParams {
  orderNo: string;
  timeRange?: [Dayjs, Dayjs] | null;
}

export const initialDeliverySearchParams: DeliverySearchParams = {
  orderNo: '',
  timeRange: null,
};
