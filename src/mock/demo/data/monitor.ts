import type { ApiMonitorVo, RedisMonitorVo, RedisTrendVo, ServerMonitorVo } from '@/api/types/monitor';

/** 生成近 12 个时间点趋势 */
function trend(base: number, variance = 0.15): { time: string; value: number }[] {
  const points: { time: string; value: number }[] = [];
  for (let i = 11; i >= 0; i -= 1) {
    const h = new Date();
    h.setHours(h.getHours() - i, 0, 0, 0);
    const pad = (n: number) => String(n).padStart(2, '0');
    const time = `${pad(h.getHours())}:00`;
    const jitter = 1 + Math.sin(i) * variance;
    points.push({ time, value: Math.round(base * jitter * 100) / 100 });
  }
  return points;
}

export const demoRedisMonitor: RedisMonitorVo = {
  redisVersion: '8.0.5',
  status: 'running',
  uptime: '2天3小时15分钟',
  role: 'master',
  runMode: 'Standalone',
  connectionCount: 12,
  maxClients: 1000,
  rejectedConnections: 0,
  memoryUsage: 120.5,
  maxMemory: 1024,
  memoryUsageRate: 11.77,
  memFragmentationRatio: 1.05,
  databaseCount: 16,
  keyTotal: 1532,
  expiredKeyCount: 45,
  evictedKeys: 12,
  expiredRate: 0.3,
  hitRate: 97.5,
  commandQps: 250,
  slowLogCount: 3,
  totalCommandsProcessed: 128450,
  totalConnectionsReceived: 860,
  aofEnabled: true,
  rdbEnabled: true,
  lastSaveTime: '2026-06-02T14:50:00',
};

export const demoRedisTrend: RedisTrendVo = {
  memoryUsageTrend: trend(480),
  hitRateTrend: trend(95, 0.02),
  commandQpsTrend: trend(1180),
};

export const demoServerMonitor: ServerMonitorVo = {
  serviceName: 'store-inventory-service',
  status: 'UP',
  jvmVersion: 'OpenJDK 64-Bit Server VM 17.0.9',
  jdkVersion: '17.0.9',
  heapUsed: 1024.5,
  nonHeapUsed: 256.3,
  gcCount: 128,
  cpuUsage: 32.6,
  loadAverage: 1.24,
  diskUsage: 58.2,
  hostName: 'inventory-node-01',
  osVersion: 'Linux x86_64',
  cpuCores: 8,
  maxHeapMemory: 2048,
  heapUsageRate: 50.0,
  gcStatus: 'NORMAL',
  threadCount: 156,
  peakThreadCount: 180,
  jvmStartTime: '2024-01-15 08:30:00',
  serviceUptime: '45天12小时',
  youngGcCount: 109,
  fullGcCount: 19,
  gcTotalTimeMs: 2450,
  systemTotalMemoryMb: 16384,
  systemAvailableMemoryMb: 8192,
  heapUsedTrend: trend(980),
  nonHeapUsedTrend: trend(240),
  gcCountTrend: trend(12, 0.3),
};

const demoApiList: ApiMonitorVo['apiList'] = [
  {
    id: 'a1',
    apiPath: '/api/goods/product/list',
    requestCount: 2860,
    successCount: 2852,
    failCount: 8,
    avgTime: 86,
    status: 'NORMAL',
  },
  {
    id: 'a2',
    apiPath: '/api/order/info/list',
    requestCount: 1520,
    successCount: 1510,
    failCount: 10,
    avgTime: 124,
    status: 'NORMAL',
  },
  {
    id: 'a3',
    apiPath: '/api/inventory/stock/list',
    requestCount: 980,
    successCount: 978,
    failCount: 2,
    avgTime: 72,
    status: 'NORMAL',
  },
  {
    id: 'a4',
    apiPath: '/api/auth/login',
    requestCount: 420,
    successCount: 405,
    failCount: 15,
    avgTime: 198,
    status: 'SLOW',
  },
  {
    id: 'a5',
    apiPath: '/api/inventory/stockin',
    requestCount: 356,
    successCount: 350,
    failCount: 6,
    avgTime: 156,
    status: 'NORMAL',
  },
  {
    id: 'a6',
    apiPath: '/api/goods/product/export',
    requestCount: 88,
    successCount: 85,
    failCount: 3,
    avgTime: 2150,
    status: 'SLOW',
  },
  {
    id: 'a7',
    apiPath: '/api/system/user/list',
    requestCount: 640,
    successCount: 640,
    failCount: 0,
    avgTime: 58,
    status: 'NORMAL',
  },
  {
    id: 'a8',
    apiPath: '/api/order/refund/list',
    requestCount: 120,
    successCount: 118,
    failCount: 2,
    avgTime: 95,
    status: 'NORMAL',
  },
  {
    id: 'a9',
    apiPath: '/api/monitor/redis/info',
    requestCount: 45,
    successCount: 38,
    failCount: 7,
    avgTime: 320,
    status: 'ERROR',
  },
];

export const demoApiMonitor: ApiMonitorVo = {
  summary: {
    totalRequests: 6984,
    successRequests: 6938,
    failRequests: 46,
    avgResponseTime: 112,
  },
  apiList: demoApiList,
  requestTrend: [
    { time: '08:00', requestCount: 420 },
    { time: '09:00', requestCount: 680 },
    { time: '10:00', requestCount: 920 },
    { time: '11:00', requestCount: 1050 },
    { time: '12:00', requestCount: 780 },
    { time: '13:00', requestCount: 650 },
    { time: '14:00', requestCount: 890 },
    { time: '15:00', requestCount: 1020 },
    { time: '16:00', requestCount: 960 },
    { time: '17:00', requestCount: 720 },
    { time: '18:00', requestCount: 540 },
    { time: '19:00', requestCount: 354 },
  ],
};

/** 按查询条件过滤接口监控 */
export function filterApiMonitor(
  data: ApiMonitorVo,
  apiPath?: string,
  status?: string
): ApiMonitorVo {
  let list = [...data.apiList];
  if (apiPath?.trim()) {
    const kw = apiPath.trim().toLowerCase();
    list = list.filter((a) => a.apiPath.toLowerCase().includes(kw));
  }
  if (status) {
    list = list.filter((a) => a.status === status);
  }
  const totalRequests = list.reduce((s, a) => s + a.requestCount, 0);
  const successRequests = list.reduce((s, a) => s + a.successCount, 0);
  const failRequests = list.reduce((s, a) => s + a.failCount, 0);
  const avgResponseTime =
    list.length > 0
      ? Math.round(list.reduce((s, a) => s + a.avgTime, 0) / list.length)
      : 0;
  return {
    summary: { totalRequests, successRequests, failRequests, avgResponseTime },
    apiList: list,
    requestTrend: data.requestTrend,
  };
}