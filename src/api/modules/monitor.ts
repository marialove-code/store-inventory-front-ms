import { http } from '../request';
import type { PageResult } from '../types/global';
import type {
  ApiMonitorQuery,
  ApiMonitorVo,
  BigKeyItem,
  RedisBigKeyQuery,
  RedisMonitorVo,
  RedisTrendVo,
  ServerMonitorVo,
} from '../types/monitor';

export const monitorRedisApi = {
  getInfo: () => http.get<RedisMonitorVo>('/monitor/redis/info'),
  getTrend: () => http.get<RedisTrendVo>('/monitor/redis/trend'),
  getBigKeyPage: (params?: RedisBigKeyQuery) =>
    http.get<PageResult<BigKeyItem>>('/monitor/redis/bigkey', { params }),
};

export const monitorServerApi = {
  getInfo: () => http.get<ServerMonitorVo>('/monitor/server'),
};

export const monitorApiApi = {
  getData: (params?: ApiMonitorQuery) => http.get<ApiMonitorVo>('/monitor/api', { params }),
};
