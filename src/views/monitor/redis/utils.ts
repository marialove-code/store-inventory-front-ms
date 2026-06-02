import type { BigKeyItem, MetricTrendPoint, RedisMonitorVo, RedisTrendVo } from '@/api';
import type { PageResult } from '@/api';

function toNumber(value: unknown, fallback = 0): number {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function toTrend(value: unknown): MetricTrendPoint[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      const row = item as Record<string, unknown>;
      return {
        time: String(row.time ?? ''),
        value: toNumber(row.value),
      };
    })
    .filter((item) => item.time);
}

function toBigKeyList(value: unknown): BigKeyItem[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => {
    const row = item as Record<string, unknown>;
    return {
      key: String(row.key ?? ''),
      size: toNumber(row.size),
      ttl: row.ttl != null ? toNumber(row.ttl) : undefined,
      type: row.type != null ? String(row.type) : undefined,
    };
  });
}

export function formatRedisStatus(status: string) {
  const map: Record<string, string> = {
    running: '运行中',
    warning: '警告',
    error: '异常',
  };
  return map[status?.toLowerCase()] ?? status ?? '-';
}

export function formatRedisRole(role: string) {
  const map: Record<string, string> = {
    master: '主节点',
    slave: '从节点',
  };
  return map[role?.toLowerCase()] ?? role ?? '-';
}

export function formatRunMode(runMode?: string) {
  if (!runMode) return '-';
  const map: Record<string, string> = {
    standalone: '单机模式',
    cluster: '集群模式',
  };
  return map[runMode.toLowerCase()] ?? runMode;
}

export function formatLastSaveTime(value?: string) {
  if (!value) return '-';
  return value.replace('T', ' ').slice(0, 19);
}

export function formatFragmentationRatio(value?: number) {
  if (value == null || !Number.isFinite(value)) return '-';
  return value.toFixed(2);
}

export function formatDatabaseRange(count: number) {
  if (!Number.isFinite(count) || count <= 0) return '-';
  if (count === 1) return 'db0';
  return `db0 ~ db${count - 1}`;
}

export function formatBigKeyTtl(ttl?: number) {
  if (ttl == null) return '-';
  if (ttl < 0) return '永久';
  return String(ttl);
}

export function normalizeRedisMonitor(data: Record<string, unknown>): RedisMonitorVo {
  const memFragmentationRatio =
    data.memFragmentationRatio != null
      ? toNumber(data.memFragmentationRatio)
      : data.fragmentationRatio != null
        ? toNumber(data.fragmentationRatio)
        : undefined;

  const slowLogCount =
    data.slowLogCount != null
      ? toNumber(data.slowLogCount)
      : data.slowQueryCount != null
        ? toNumber(data.slowQueryCount)
        : undefined;

  return {
    redisVersion: String(data.redisVersion ?? '-'),
    status: String(data.status ?? 'unknown'),
    uptime: String(data.uptime ?? '-'),
    role: String(data.role ?? 'master'),
    runMode: data.runMode != null ? String(data.runMode) : undefined,
    connectionCount: toNumber(data.connectionCount),
    maxClients: data.maxClients != null ? toNumber(data.maxClients) : undefined,
    rejectedConnections: toNumber(data.rejectedConnections),
    memoryUsage: toNumber(data.memoryUsage),
    maxMemory: toNumber(data.maxMemory),
    memoryUsageRate: toNumber(data.memoryUsageRate),
    memFragmentationRatio,
    databaseCount: toNumber(data.databaseCount),
    keyTotal: toNumber(data.keyTotal),
    expiredKeyCount: toNumber(data.expiredKeyCount),
    expiredRate: toNumber(data.expiredRate),
    hitRate: toNumber(data.hitRate),
    commandQps: toNumber(data.commandQps),
    slowLogCount,
    totalCommandsProcessed:
      data.totalCommandsProcessed != null ? toNumber(data.totalCommandsProcessed) : undefined,
    totalConnectionsReceived:
      data.totalConnectionsReceived != null ? toNumber(data.totalConnectionsReceived) : undefined,
    aofEnabled: typeof data.aofEnabled === 'boolean' ? data.aofEnabled : undefined,
    rdbEnabled: typeof data.rdbEnabled === 'boolean' ? data.rdbEnabled : undefined,
    lastSaveTime: data.lastSaveTime != null ? String(data.lastSaveTime) : undefined,
  };
}

export function normalizeRedisTrend(data: Record<string, unknown>): RedisTrendVo {
  return {
    memoryUsageTrend: toTrend(data.memoryUsageTrend),
    hitRateTrend: toTrend(data.hitRateTrend),
    commandQpsTrend: toTrend(data.commandQpsTrend),
  };
}

export function normalizeBigKeyPage(data: Record<string, unknown>): PageResult<BigKeyItem> {
  return {
    records: toBigKeyList(data.records),
    total: toNumber(data.total),
    current: toNumber(data.current, 1),
    size: toNumber(data.size, 5),
  };
}
