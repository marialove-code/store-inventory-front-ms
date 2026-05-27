import { http } from '../request';
import type { UserListParams } from '../types/user';
import type { PageResult, Result } from '../types/global';

export const userApi = {
  getList: (params: UserListParams) => http.get<PageResult<unknown>>('/sysUser/list', { params }),
  remove: (id: string) => http.delete<void>(`/sysUser/${id}`),
  batchRemove: (ids: (string | number)[]) =>
    http.delete<void>('/sysUser/batch', { data: ids }),
  resetPassword: (id: string) => http.put<void>(`/sysUser/${id}/resetPassword`),
  updateStatus: (id: string, status: number) =>
    http.put<void>(`/sysUser/${id}/status`, null, { params: { status } }),
  getRoleIds: (userId: string) => http.get<string[]>(`/sysUser/${userId}/roleIds`),
  assignRoles: (userId: string, roleIds: string[]) =>
    http.post<void>(`/sysUser/${userId}/role`, roleIds),
  getById: (id: string) => http.get<unknown>(`/sysUser/user/${id}`),
  update: (id: string, data: unknown) => http.put<void>(`/sysUser/user/${id}`, data),
  uploadAvatar: (formData: FormData) =>
    http.post<string>('/sysUser/uploadAvatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};
