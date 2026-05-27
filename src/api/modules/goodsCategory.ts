import { http } from '../request';

export const goodsCategoryApi = {
  getTree: (params?: { keyword?: string }) =>
    http.get<unknown[]>('/goods/category/tree', { params }),
  create: (data: unknown) => http.post<void>('/goods/category', data),
  update: (id: string, data: unknown) => http.put<void>(`/goods/category/${id}`, data),
  remove: (id: string) => http.delete<void>(`/goods/category/${id}`),
  batchRemove: (ids: (string | number)[]) =>
    http.delete<void>('/goods/category/batch', { data: ids }),
  updateStatus: (id: string, status: number) =>
    http.put<void>(`/goods/category/${id}/status`, null, { params: { status } }),
  batchUpdateStatus: (ids: (string | number)[], status: number) =>
    http.put<void>('/goods/category/batch/status', { ids, status }),
};
