import { http } from '../request';
import type { PermissionListParams } from '../types/permission';
import type { PageResult } from '../types/global';

export const permissionApi = {
  getList: (params: PermissionListParams) =>
    http.get<PageResult<unknown>>('/sysPermission/list', { params }),
  getTree: () => http.get<unknown[]>('/sysPermission/tree'),
  create: (data: unknown) => http.post<void>('/sysPermission', data),
  update: (id: string, data: unknown) => http.put<void>(`/sysPermission/${id}`, data),
  remove: (id: string) => http.delete<void>(`/sysPermission/${id}`),
  updateStatus: (id: string, status: number) =>
    http.put<void>(`/sysPermission/${id}/status`, null, { params: { status } }),
};
