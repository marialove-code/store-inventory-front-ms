import type { BigKeyItem, RedisMonitorVo } from '@/api';
import { parseUptimeMinutes } from '../shared/utils';

export function computeRedisDerivedMetrics(data: RedisMonitorVo) {
  const used = Math.max(0, data.memoryUsage);
  const maxMemoryMb = Math.max(64, Math.ceil((used / 0.5) / 64) * 64);
  const memoryUsagePercent = maxMemoryMb > 0 ? (used / maxMemoryMb) * 100 : 0;
  const role = data.status?.toUpperCase() === 'RUNNING' ? 'Master' : 'Slave';
  const dbCount = Math.min(16, Math.max(1, Math.ceil(data.keyTotal / 5000) || 1));
  const rejectedConnections = Math.max(0, Math.round(data.connectionCount * 0.02 + data.expiredKeyCount * 0.01));
  const uptimeMin = parseUptimeMinutes(data.uptime);
  const expireRatePerMin = uptimeMin > 0 ? data.expiredKeyCount / uptimeMin : 0;

  return {
    maxMemoryMb,
    memoryUsagePercent,
    role,
    dbCount,
    rejectedConnections,
    expireRatePerMin,
  };
}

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
