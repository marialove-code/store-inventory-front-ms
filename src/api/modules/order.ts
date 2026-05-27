import { http } from '../request';
import type { PageResult } from '../types/global';
import type {
  OrderCreatePayload,
  OrderDeliverPayload,
  OrderDeliverQuery,
  OrderQuery,
  OrderRefundAuditPayload,
  OrderRefundQuery,
} from '../types/order';

export const orderListApi = {
  getList: (params: OrderQuery) => http.get<PageResult<unknown>>('/order/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/order/${id}`),
  create: (data: OrderCreatePayload) => http.post<void>('/order', data),
  confirmPay: (id: string) => http.put<void>(`/order/${id}/pay`),
  cancel: (id: string) => http.put<void>(`/order/${id}/cancel`),
};

export const orderDeliverApi = {
  getList: (params: OrderDeliverQuery) => http.get<PageResult<unknown>>('/order/deliver/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/order/deliver/${id}`),
  deliver: (id: string, data: OrderDeliverPayload) => http.put<void>(`/order/deliver/${id}`, data),
};

export const orderRefundApi = {
  getList: (params: OrderRefundQuery) => http.get<PageResult<unknown>>('/order/refund/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/order/refund/${id}`),
  approve: (id: string, data?: OrderRefundAuditPayload) => http.put<void>(`/order/refund/${id}/approve`, data),
  reject: (id: string, data?: OrderRefundAuditPayload) => http.put<void>(`/order/refund/${id}/reject`, data),
};
