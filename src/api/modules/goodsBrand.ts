import { http } from '../request';
import type { GoodsBrandListParams } from '../types/goods';
import type { PageResult } from '../types/global';

export const goodsBrandApi = {
  getList: (params: GoodsBrandListParams) =>
    http.get<PageResult<unknown>>('/goods/brand/list', { params }),
  listAll: () => http.get<unknown[]>('/goods/brand/listAll'),
  create: (data: unknown) => http.post<void>('/goods/brand', data),
  update: (id: string, data: unknown) => http.put<void>(`/goods/brand/${id}`, data),
  remove: (id: string) => http.delete<void>(`/goods/brand/${id}`),
  batchRemove: (ids: (string | number)[]) =>
    http.delete<void>('/goods/brand/batch', { data: ids }),
  updateStatus: (id: string, status: number) =>
    http.put<void>(`/goods/brand/${id}/status`, null, { params: { status } }),
  uploadLogo: (formData: FormData) =>
    http.post<string>('/goods/brand/uploadLogo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};
