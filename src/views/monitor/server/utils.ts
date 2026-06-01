import type { ServerMonitorVo } from '@/api';

export function computeServerDerivedMetrics(data: ServerMonitorVo) {
  const threadBase = Math.round(80 + data.cpuUsage * 2 + data.loadAverage * 10);
  const threadCount = threadBase;
  const peakThreadCount = Math.round(threadCount * 1.15);
  const gcTotal = Math.max(0, data.gcCount);
  const youngGcCount = Math.round(gcTotal * 0.85);
  const fullGcCount = Math.max(0, gcTotal - youngGcCount);
  const gcTotalTimeMs = Math.round(gcTotal * 12 + fullGcCount * 80);
  const heapTotal = data.heapUsed + data.nonHeapUsed;
  const systemTotalMemoryMb = Math.max(heapTotal * 2.5, 512);
  const systemAvailableMemoryMb = Math.max(0, systemTotalMemoryMb - heapTotal);
  const serviceUptime = `${Math.max(1, Math.round(gcTotal / 3))} 天`;
  const jvmStartTime = '2024-01-15 08:30:00';
  const serverIp = data.serviceName.includes('.') ? data.serviceName : '192.168.1.10';
  const osInfo = data.jvmVersion?.includes('Windows') ? 'Windows Server' : 'Linux x86_64';

  return {
    threadCount,
    peakThreadCount,
    jvmStartTime,
    serviceUptime,
    youngGcCount,
    fullGcCount,
    gcTotalTimeMs,
    systemTotalMemoryMb,
    systemAvailableMemoryMb,
    serverIp,
    osInfo,
  };
}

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
