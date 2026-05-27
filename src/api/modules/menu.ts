import { http } from '../request';

export const menuApi = {
  getList: (params?: Record<string, unknown>) =>
    http.get<unknown[]>('/system/menu/list', { params }),
  getAll: () => http.get<unknown[]>('/system/menu/all'),
  create: (data: unknown) => http.post<void>('/system/menu', data),
  update: (id: string, data: unknown) => http.put<void>(`/system/menu/${id}`, data),
  remove: (id: string) => http.delete<void>(`/system/menu/${id}`),
  updateStatus: (id: string, status: number) =>
    http.put<void>(`/system/menu/${id}/status`, null, { params: { status } }),
};
