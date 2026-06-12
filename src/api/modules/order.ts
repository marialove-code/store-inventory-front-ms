import { http } from '../request';
import type { PageResult } from '../types/global';
import type {
  OrderCreatePayload,
  OrderDeliveryPayload,
  OrderDeliveryQuery,
  OrderQuery,
  OrderRefundAuditPayload,
  OrderRefundCreatePayload,
  OrderRefundQuery,
} from '../types/order';

export const orderListApi = {
  getList: (params: OrderQuery) => http.get<PageResult<unknown>>('/order/info/list', { params }),
  create: (data: OrderCreatePayload) => http.post<void>('/order/info/add', data),
  confirmPay: (id: string) => http.put<void>(`/order/info/${id}/pay`),
  cancel: (id: string) => http.put<void>(`/order/info/${id}/cancel`),
  confirmReceive: (id: string) => http.put<void>(`/order/info/${id}/receive`),
};

export const orderDeliveryApi = {
  getList: (params: OrderDeliveryQuery) => http.get<PageResult<unknown>>('/order/delivery/list', { params }),
  delivery: (id: string, data: OrderDeliveryPayload) => http.put<void>(`/order/delivery/${id}`, data),
};

export const orderRefundApi = {
  getList: (params: OrderRefundQuery) => http.get<PageResult<unknown>>('/order/refund/list', { params }),
  create: (data: OrderRefundCreatePayload) => http.post<void>('/order/refund', data),
  approve: (id: string, data?: OrderRefundAuditPayload) => http.put<void>(`/order/refund/${id}/approve`, data),
  reject: (id: string, data?: OrderRefundAuditPayload) => http.put<void>(`/order/refund/${id}/reject`, data),
};
