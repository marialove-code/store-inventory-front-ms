import { http } from '../request';
import type { LoginParams, LoginResult, RegisterParams, CurrentUserVo } from '../types/auth';
import type { Result } from '../types/global';

export const authApi = {
  login: (data: LoginParams) => http.post<LoginResult>('/auth/login', data),
  register: (data: RegisterParams) => http.post<unknown>('/auth/register', data),
  logout: () => http.post<void>('/auth/logout'),
  getCurrent: () => http.get<CurrentUserVo>('/auth/current'),
};

export type { LoginParams, LoginResult, RegisterParams, CurrentUserVo };
