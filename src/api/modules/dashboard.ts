import { http } from '../request';
import type { DashboardIndexVo, DashboardPeriod } from '../types/dashboard';

/**
 * 首页工作台 API
 */
export const dashboardApi = {
  /** GET /dashboard/index 工作台聚合数据 */
  getIndex: (params?: { period?: DashboardPeriod }) =>
    http.get<DashboardIndexVo>('/dashboard/index', { params }),
};
