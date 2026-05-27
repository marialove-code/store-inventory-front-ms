import type { ServerMonitorVo } from '@/api';

export function normalizeServerMonitor(data: Record<string, unknown>): ServerMonitorVo {
  return {
    serviceName: String(data.serviceName ?? '-'),
    status: String(data.status ?? 'UNKNOWN'),
    jvmVersion: String(data.jvmVersion ?? '-'),
    jdkVersion: String(data.jdkVersion ?? '-'),
    heapUsed: Number(data.heapUsed ?? 0),
    nonHeapUsed: Number(data.nonHeapUsed ?? 0),
    gcCount: Number(data.gcCount ?? 0),
    cpuUsage: Number(data.cpuUsage ?? 0),
    loadAverage: Number(data.loadAverage ?? 0),
    diskUsage: Number(data.diskUsage ?? 0),
    heapUsedTrend: data.heapUsedTrend as ServerMonitorVo['heapUsedTrend'],
    nonHeapUsedTrend: data.nonHeapUsedTrend as ServerMonitorVo['nonHeapUsedTrend'],
    gcCountTrend: data.gcCountTrend as ServerMonitorVo['gcCountTrend'],
  };
}
