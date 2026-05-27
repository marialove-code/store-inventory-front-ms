import type { Dayjs } from 'dayjs';
import type { OrderRefundVo } from '@/api';

export type RefundItem = OrderRefundVo;

export interface RefundSearchParams {
  orderNo: string;
  refundStatus?: string;
  timeRange?: [Dayjs, Dayjs] | null;
}

export const initialRefundSearchParams: RefundSearchParams = {
  orderNo: '',
  refundStatus: undefined,
  timeRange: null,
};

export type AuditAction = 'approve' | 'reject';
