/** 指标趋势点 */
export interface MetricTrendPoint {
  time: string;
  value: number;
}

/** Redis 大 Key */
export interface BigKeyItem {
  key: string;
  size: number;
  ttl?: number;
  type?: string;
}

/** Redis 基础监控（/monitor/redis/info） */
export interface RedisMonitorVo {
  redisVersion: string;
  status: string;
  uptime: string;
  role: string;
  runMode?: string;
  connectionCount: number;
  maxClients?: number;
  rejectedConnections: number;
  memoryUsage: number;
  maxMemory: number;
  memoryUsageRate: number;
  memFragmentationRatio?: number;
  databaseCount: number;
  keyTotal: number;
  expiredKeyCount: number;
  evictedKeys?: number;
  expiredRate: number;
  hitRate: number;
  commandQps: number;
  slowLogCount?: number;
  totalCommandsProcessed?: number;
  totalConnectionsReceived?: number;
  aofEnabled?: boolean;
  rdbEnabled?: boolean;
  lastSaveTime?: string;
}

/** Redis 趋势（/monitor/redis/trend） */
export interface RedisTrendVo {
  memoryUsageTrend: MetricTrendPoint[];
  hitRateTrend: MetricTrendPoint[];
  commandQpsTrend: MetricTrendPoint[];
}

/** 大 Key 分页查询参数 */
export interface RedisBigKeyQuery {
  page?: number;
  size?: number;
}

/** 服务监控 */
export interface ServerMonitorVo {
  serviceName: string;
  status: string;
  jvmVersion: string;
  jdkVersion: string;
  heapUsed: number;
  nonHeapUsed: number;
  gcCount: number;
  cpuUsage: number;
  loadAverage: number;
  diskUsage: number;
  hostName?: string;
  osVersion?: string;
  cpuCores?: number;
  maxHeapMemory?: number;
  heapUsageRate?: number;
  gcStatus?: string;
  threadCount?: number;
  peakThreadCount?: number;
  jvmStartTime?: string;
  serviceUptime?: string;
  youngGcCount?: number;
  fullGcCount?: number;
  gcTotalTimeMs?: number;
  systemTotalMemoryMb?: number;
  systemAvailableMemoryMb?: number;
  heapUsedTrend?: MetricTrendPoint[];
  nonHeapUsedTrend?: MetricTrendPoint[];
  gcCountTrend?: MetricTrendPoint[];
}

/** 接口监控 */
export interface ApiMonitorSummary {
  totalRequests: number;
  successRequests: number;
  failRequests: number;
  avgResponseTime: number;
}

export interface ApiPerfItem {
  id?: string;
  apiPath: string;
  requestCount: number;
  successCount: number;
  failCount: number;
  avgTime: number;
  status: string;
  lastAccessTime?: string;
}

export interface ApiRequestTrendPoint {
  time: string;
  requestCount: number;
}

export interface ApiMonitorQuery {
  apiPath?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
}

export interface ApiMonitorVo {
  summary: ApiMonitorSummary;
  apiList: ApiPerfItem[];
  requestTrend: ApiRequestTrendPoint[];
}
