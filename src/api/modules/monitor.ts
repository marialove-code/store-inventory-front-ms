import { http } from '../request';
import type { ApiMonitorQuery, ApiMonitorVo, RedisMonitorVo, ServerMonitorVo } from '../types/monitor';

export const monitorRedisApi = {
  getInfo: () => http.get<RedisMonitorVo>('/monitor/redis'),
};

export const monitorServerApi = {
  getInfo: () => http.get<ServerMonitorVo>('/monitor/server'),
};

export const monitorApiApi = {
  getData: (params?: ApiMonitorQuery) => http.get<ApiMonitorVo>('/monitor/api', { params }),
};
