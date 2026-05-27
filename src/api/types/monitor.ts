/** 指标趋势点 */
export interface MetricTrendPoint {
  time: string;
  value: number;
}

/** Redis 监控 */
export interface BigKeyItem {
  key: string;
  size: number;
  ttl?: number;
  type?: string;
}

export interface RedisMonitorVo {
  redisVersion: string;
  status: string;
  uptime: string;
  connectionCount: number;
  keyTotal: number;
  expiredKeyCount: number;
  memoryUsage: number;
  hitRate: number;
  commandQps: number;
  memoryUsageTrend?: MetricTrendPoint[];
  hitRateTrend?: MetricTrendPoint[];
  commandQpsTrend?: MetricTrendPoint[];
  bigKeyList: BigKeyItem[];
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
