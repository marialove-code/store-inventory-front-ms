import type { ApiMonitorVo, RedisMonitorVo, ServerMonitorVo } from '@/api/types/monitor';

/** 生成近 12 个时间点趋势 */
function trend(base: number, unit: string, variance = 0.15): { time: string; value: number }[] {
  const points: { time: string; value: number }[] = [];
  for (let i = 11; i >= 0; i -= 1) {
    const h = new Date();
    h.setHours(h.getHours() - i, 0, 0, 0);
    const pad = (n: number) => String(n).padStart(2, '0');
    const time = `${pad(h.getHours())}:00`;
    const jitter = 1 + (Math.sin(i) * variance);
    points.push({ time, value: Math.round(base * jitter * 100) / 100 });
  }
  void unit;
  return points;
}

export const demoRedisMonitor: RedisMonitorVo = {
  redisVersion: '7.2.4',
  status: 'RUNNING',
  uptime: '15 天 6 小时',
  connectionCount: 48,
  keyTotal: 12840,
  expiredKeyCount: 326,
  memoryUsage: 512.6,
  hitRate: 96.8,
  commandQps: 1240,
  memoryUsageTrend: trend(480, 'MB'),
  hitRateTrend: trend(95, '%', 0.02),
  commandQpsTrend: trend(1180, 'QPS'),
  bigKeyList: [
    { key: 'cache:goods:category:tree', size: 2048576, ttl: 3600, type: 'string' },
    { key: 'session:user:online:*', size: 1536000, ttl: 7200, type: 'hash' },
    { key: 'inventory:warn:list', size: 892416, ttl: 600, type: 'list' },
    { key: 'order:pending:queue', size: 655360, ttl: -1, type: 'zset' },
    { key: 'sys:dict:all', size: 524288, ttl: 86400, type: 'string' },
  ],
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
  heapUsedTrend: trend(980, 'MB'),
  nonHeapUsedTrend: trend(240, 'MB'),
  gcCountTrend: trend(12, '次', 0.3),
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
    apiPath: '/api/monitor/redis',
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
