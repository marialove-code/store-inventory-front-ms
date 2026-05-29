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
  getList: (params: StockReceiptQuery) => http.get<PageResult<unknown>>('/stock/receipt/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/stock/receipt/${id}`),
  create: (data: StockReceiptPayload) => http.post<void>('/stock/receipt', data),
};

export const stockOutboundApi = {
  getList: (params: StockOutboundQuery) => http.get<PageResult<unknown>>('/stock/outbound/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/stock/outbound/${id}`),
  create: (data: StockOutboundPayload) => http.post<void>('/stock/outbound', data),
};

export const stockWarnApi = {
  getList: (params: StockWarnQuery) => http.get<PageResult<unknown>>('/stock/warn/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/stock/warn/${id}`),
  updateStockWarn: (id: string, stockWarn: number) =>
    http.put<void>(`/stock/warn/${id}/stockWarn`, { stockWarn }),
};

export const stockFlowApi = {
  getList: (params: StockFlowQuery) => http.get<PageResult<unknown>>('/stock/flow/list', { params }),
  getDetail: (id: string) => http.get<unknown>(`/stock/flow/${id}`),
  export: (params: Omit<StockFlowQuery, 'pageNum' | 'pageSize'>) =>
    httpBlob({ url: '/stock/flow/export', method: 'post', data: params }),
};
