import { http } from '../request';
import type { ProfileLogoutAllVo, ProfileOverviewVo } from '../types/profile';

/**
 * 个人主页 API
 */
export const profileApi = {
  /** GET /profile/overview 个人主页聚合数据 */
  getOverview: () => http.get<ProfileOverviewVo>('/profile/overview'),

  /** POST /profile/logout-all-devices 一键下线其他终端（保留当前会话） */
  logoutAllDevices: () => http.post<ProfileLogoutAllVo>('/profile/logout-all-devices'),
};
