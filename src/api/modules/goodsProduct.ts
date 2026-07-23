import { http, httpBlob } from '../request';
import type { GoodsExportParams, GoodsProductListParams } from '../types/goods';
import type { PageResult } from '../types/global';

export const goodsProductApi = {
  getList: (params: GoodsProductListParams) =>
    http.get<PageResult<unknown>>('/goods/product/list', { params }),
  /** 按 id 批量查询（保序），智搜 V2 回填表格 */
  listByIds: (ids: (string | number)[]) =>
    http.get<unknown[]>('/goods/product/listByIds', {
      params: { ids: ids.map(String).join(',') },
    }),
  create: (data: unknown) => http.post<void>('/goods/product', data),
  update: (id: string, data: unknown) => http.put<void>(`/goods/product/${id}`, data),
  remove: (id: string) => http.delete<void>(`/goods/product/${id}`),
  batchRemove: (ids: (string | number)[]) =>
    http.delete<void>('/goods/product/batch', { data: ids }),
  updateShelf: (id: string, shelfStatus: number) =>
    http.put<void>(`/goods/product/${id}/shelf`, null, { params: { shelfStatus } }),
  batchUpdateShelf: (ids: (string | number)[], shelfStatus: number) =>
    http.put<void>('/goods/product/batch/shelf', { ids, shelfStatus }),
  uploadImage: (formData: FormData) =>
    http.post<string>('/goods/product/uploadImage', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  importExcel: (formData: FormData) =>
    http.post<{ successCount?: number; failCount?: number; success?: number; fail?: number }>(
      '/goods/product/import',
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' }, timeout: 120000 }
    ),
  exportExcel: (data: GoodsExportParams) =>
    httpBlob({ url: '/goods/product/export', method: 'post', data }),
  downloadImportTemplate: () => httpBlob({ url: '/goods/product/importTemplate', method: 'get' }),
};
