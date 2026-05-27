import type { BigKeyItem, RedisMonitorVo } from '@/api';

export function normalizeRedisMonitor(data: Record<string, unknown>): RedisMonitorVo {
  const bigKeyList = (data.bigKeyList as Record<string, unknown>[] | undefined) || [];
  return {
    redisVersion: String(data.redisVersion ?? '-'),
    status: String(data.status ?? 'UNKNOWN'),
    uptime: String(data.uptime ?? '-'),
    connectionCount: Number(data.connectionCount ?? 0),
    keyTotal: Number(data.keyTotal ?? 0),
    expiredKeyCount: Number(data.expiredKeyCount ?? 0),
    memoryUsage: Number(data.memoryUsage ?? 0),
    hitRate: Number(data.hitRate ?? 0),
    commandQps: Number(data.commandQps ?? 0),
    memoryUsageTrend: data.memoryUsageTrend as RedisMonitorVo['memoryUsageTrend'],
    hitRateTrend: data.hitRateTrend as RedisMonitorVo['hitRateTrend'],
    commandQpsTrend: data.commandQpsTrend as RedisMonitorVo['commandQpsTrend'],
    bigKeyList: bigKeyList.map(
      (item): BigKeyItem => ({
        key: String(item.key ?? ''),
        size: Number(item.size ?? 0),
        ttl: item.ttl != null ? Number(item.ttl) : undefined,
        type: item.type != null ? String(item.type) : undefined,
      })
    ),
  };
}
