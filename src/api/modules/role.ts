import { http } from '../request';
import type { RoleListParams } from '../types/role';
import type { PageResult } from '../types/global';

export const roleApi = {
  getList: (params: RoleListParams) => http.get<PageResult<unknown>>('/sysRole/list', { params }),
  listAll: () => http.get<unknown[]>('/sysRole/listAll'),
  create: (data: unknown) => http.post<void>('/sysRole', data),
  update: (id: string, data: unknown) => http.put<void>(`/sysRole/${id}`, data),
  remove: (id: string) => http.delete<void>(`/sysRole/${id}`),
  batchRemove: (ids: (string | number)[]) =>
    http.delete<void>('/sysRole/batch', { data: ids }),
  updateStatus: (id: string, status: number) =>
    http.put<void>(`/sysRole/${id}/status`, null, { params: { status } }),
  getPermissionTree: () => http.get<unknown>('/sysRole/permission/tree'),
  getPermissionIds: (roleId: string) => http.get<string[]>(`/sysRole/${roleId}/permissionIds`),
  assignPermissions: (roleId: string, permIds: string[]) =>
    http.post<void>(`/sysRole/${roleId}/permission`, permIds),
};
