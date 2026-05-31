import type { Dayjs } from 'dayjs';
import type { OrderVo } from '@/api';

export type OrderItem = OrderVo;

export interface OrderSearchParams {
  orderNo: string;
  goodsName: string;
  orderStatus?: number;
  timeRange?: [Dayjs, Dayjs] | null;
}

export const initialOrderSearchParams: OrderSearchParams = {
  orderNo: '',
  goodsName: '',
  orderStatus: undefined,
  timeRange: null,
};

export interface GoodsOption {
  label: string;
  value: string;
  goodsName: string;
  costPrice: number;
  salePrice: number;
}
