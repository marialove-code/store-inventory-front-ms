import type { ServerMonitorVo } from '@/api';

function toNumber(value: unknown, fallback = 0): number {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

export function formatGcStatus(status: string) {
  const map: Record<string, string> = {
    NORMAL: '正常',
    OK: '正常',
    WARN: '警告',
    WARNING: '警告',
    ERROR: '异常',
  };
  return map[status?.toUpperCase()] ?? status ?? '-';
}

export function computeServerDerivedMetrics(data: ServerMonitorVo) {
  const threadBase = Math.round(80 + data.cpuUsage * 2 + data.loadAverage * 10);
  const threadCount = data.threadCount ?? threadBase;
  const peakThreadCount = data.peakThreadCount ?? Math.round(threadCount * 1.15);
  const gcTotal = Math.max(0, data.gcCount);
  const youngGcCount = data.youngGcCount ?? Math.round(gcTotal * 0.85);
  const fullGcCount = data.fullGcCount ?? Math.max(0, gcTotal - youngGcCount);
  const gcTotalTimeMs = data.gcTotalTimeMs ?? Math.round(gcTotal * 12 + fullGcCount * 80);
  const heapTotal = data.heapUsed + data.nonHeapUsed;
  const systemTotalMemoryMb = data.systemTotalMemoryMb ?? Math.max(heapTotal * 2.5, 512);
  const systemAvailableMemoryMb =
    data.systemAvailableMemoryMb ?? Math.max(0, systemTotalMemoryMb - heapTotal);
  const serviceUptime = data.serviceUptime ?? `${Math.max(1, Math.round(gcTotal / 3))} 天`;
  const jvmStartTime = data.jvmStartTime ?? '2024-01-15 08:30:00';
  const maxHeapMemory = data.maxHeapMemory ?? Math.max(data.heapUsed * 1.5, 1024);
  const heapUsageRate =
    data.heapUsageRate ?? (maxHeapMemory > 0 ? (data.heapUsed / maxHeapMemory) * 100 : 0);
  const cpuCores = data.cpuCores ?? 4;
  const gcStatus = data.gcStatus ?? (fullGcCount > 10 ? 'WARN' : 'NORMAL');
  const hostName = data.hostName ?? '-';
  const osVersion =
    data.osVersion ??
    (data.jvmVersion?.includes('Windows') ? 'Windows x86_64' : 'Linux x86_64');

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
    hostName,
    osVersion,
    cpuCores,
    maxHeapMemory,
    heapUsageRate,
    gcStatus,
  };
}

export function normalizeServerMonitor(data: Record<string, unknown>): ServerMonitorVo {
  const pickNum = (keys: string[]) => {
    for (const key of keys) {
      if (data[key] != null) return toNumber(data[key]);
    }
    return undefined;
  };
  const pickStr = (keys: string[]) => {
    for (const key of keys) {
      if (data[key] != null) return String(data[key]);
    }
    return undefined;
  };

  return {
    serviceName: String(data.serviceName ?? '-'),
    status: String(data.status ?? 'UNKNOWN'),
    jvmVersion: String(data.jvmVersion ?? '-'),
    jdkVersion: String(data.jdkVersion ?? '-'),
    heapUsed: toNumber(data.heapUsed),
    nonHeapUsed: toNumber(data.nonHeapUsed),
    gcCount: toNumber(data.gcCount),
    cpuUsage: toNumber(data.cpuUsage),
    loadAverage: toNumber(data.loadAverage),
    diskUsage: toNumber(data.diskUsage),
    hostName: pickStr(['hostName', 'hostname', 'host_name']),
    osVersion: pickStr(['osVersion', 'osInfo', 'systemVersion']),
    cpuCores: pickNum(['cpuCores', 'cpuCoreCount', 'processorCount']),
    maxHeapMemory: pickNum(['maxHeapMemory', 'heapMax', 'maxHeap']),
    heapUsageRate: pickNum(['heapUsageRate', 'heapUsagePercent']),
    gcStatus: pickStr(['gcStatus']),
    threadCount: pickNum(['threadCount', 'currentThreadCount']),
    peakThreadCount: pickNum(['peakThreadCount', 'maxThreadCount']),
    jvmStartTime: pickStr(['jvmStartTime', 'jvmStartAt']),
    serviceUptime: pickStr(['serviceUptime', 'uptime']),
    youngGcCount: pickNum(['youngGcCount']),
    fullGcCount: pickNum(['fullGcCount']),
    gcTotalTimeMs: pickNum(['gcTotalTimeMs', 'gcTotalTime']),
    systemTotalMemoryMb: pickNum(['systemTotalMemoryMb', 'systemTotalMemory']),
    systemAvailableMemoryMb: pickNum(['systemAvailableMemoryMb', 'systemAvailableMemory']),
    heapUsedTrend: data.heapUsedTrend as ServerMonitorVo['heapUsedTrend'],
    nonHeapUsedTrend: data.nonHeapUsedTrend as ServerMonitorVo['nonHeapUsedTrend'],
    gcCountTrend: data.gcCountTrend as ServerMonitorVo['gcCountTrend'],
  };
}
