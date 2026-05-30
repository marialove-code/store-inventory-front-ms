import { http, httpBlob } from '../request';
import type { PageResult } from '../types/global';
import type {
  StockFlowQuery,
  StockListQuery,
  StockOutboundPayload,
  StockOutboundQuery,
  StockReceiptPayload,
  StockReceiptQuery,
  StockWarnPayload,
  StockWarnQuery,
} from '../types/stock';

export const stockListApi = {
  getList: (params: StockListQuery) => http.get<PageResult<unknown>>('/inventory/stock/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/inventory/stock/list/${id}`),
  updateStockWarn: (id: string, data: StockWarnPayload) =>
    http.put<void>(`/inventory/stock/list/${id}/stockWarn`, data),
};

export const stockReceiptApi = {
  getList: (params: StockReceiptQuery) => http.get<PageResult<unknown>>('/inventory/stockin/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/inventory/stockin/${id}`),
  create: (data: StockReceiptPayload) => http.post<void>('/inventory/stockin', data),
};

export const stockOutboundApi = {
  getList: (params: StockOutboundQuery) => http.get<PageResult<unknown>>('/inventory/stockout/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/inventory/stockout/${id}`),
  create: (data: StockOutboundPayload) => http.post<void>('/inventory/stockout', data),
};

export const stockWarnApi = {
  getList: (params: StockWarnQuery) => http.get<PageResult<unknown>>('/inventory/warn/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/inventory/warn/${id}`),
  updateStockWarn: (id: string, stockWarn: number) =>
    http.put<void>(`/inventory/warn/${id}/stockWarn`, { stockWarn }),
};

export const stockFlowApi = {
  getList: (params: StockFlowQuery) => http.get<PageResult<unknown>>('/inventory/flow/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/inventory/flow/${id}`),
  export: (params: Omit<StockFlowQuery, 'pageNum' | 'pageSize'>) =>
    httpBlob({ url: '/inventory/flow/export', method: 'post', data: params }),
};
