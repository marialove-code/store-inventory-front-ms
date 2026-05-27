import { http } from '../request';
import type { OnlineListParams, RedisPageParams } from '../types/online';
import type { PageResult } from '../types/global';

export const onlineApi = {
  getList: (params: OnlineListParams) => http.get<PageResult<unknown>>('/sys/online/list', { params }),
  kick: (tokenKey: string) => http.delete<void>(`/sys/online/${encodeURIComponent(tokenKey)}`),
  getRedisInfo: () => http.get<unknown>('/sys/online/redis/info'),
  getRedisPage: (params: RedisPageParams) =>
    http.get<PageResult<unknown>>('/sys/online/redis/page', { params }),
  deleteRedisKey: (key: string) =>
    http.delete<void>('/sys/online/redis/del', { params: { key } }),
};
