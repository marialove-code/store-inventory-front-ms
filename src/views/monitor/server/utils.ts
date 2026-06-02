import type { MetricTrendPoint, ServerMonitorVo } from '@/api';

function toNumber(value: unknown, fallback = 0): number {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function toOptionalNumber(value: unknown): number | undefined {
  if (value == null || value === '') return undefined;
  const num = Number(value);
  return Number.isFinite(num) ? num : undefined;
}

function toOptionalString(value: unknown): string | undefined {
  if (value == null) return undefined;
  const str = String(value).trim();
  return str ? str : undefined;
}

function toTrendList(value: unknown): MetricTrendPoint[] {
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

export function formatGcStatus(status?: string) {
  if (!status) return '-';
  const map: Record<string, string> = {
    NORMAL: '正常',
    OK: '正常',
    WARN: '警告',
    WARNING: '警告',
    ERROR: '异常',
  };
  return map[status.toUpperCase()] ?? status;
}

export function formatServerDisplayTime(value?: string) {
  if (!value) return '-';
  return value.replace('T', ' ').slice(0, 19);
}

/** 将后端 GET /monitor/server 响应归一化为页面模型 */
export function normalizeServerMonitor(data: Record<string, unknown>): ServerMonitorVo {
  return {
    serviceName: String(data.serviceName ?? '-'),
    status: String(data.status ?? 'UNKNOWN'),
    jvmVersion: String(data.jvmVersion ?? '-'),
    jdkVersion: String(data.jdkVersion ?? '-'),
    heapUsed: toNumber(data.heapUsed),
    nonHeapUsed: toNumber(data.nonHeapUsed),
    gcCount: toNumber(data.gcCount),
    heapUsedTrend: toTrendList(data.heapUsedTrend),
    nonHeapUsedTrend: toTrendList(data.nonHeapUsedTrend),
    gcCountTrend: toTrendList(data.gcCountTrend),
    threadCount: toOptionalNumber(data.threadCount),
    peakThreadCount: toOptionalNumber(data.peakThreadCount),
    jvmStartTime: toOptionalString(data.jvmStartTime),
    serviceUptime: toOptionalString(data.serviceUptime),
    cpuCores: toOptionalNumber(data.cpuCores),
    hostName: toOptionalString(data.hostName),
    osVersion: toOptionalString(data.osVersion),
    systemTotalMemoryMb: toOptionalNumber(data.systemTotalMemoryMb),
    systemAvailableMemoryMb: toOptionalNumber(data.systemAvailableMemoryMb),
    maxHeapMemory: toOptionalNumber(data.maxHeapMemory),
    heapUsageRate: toOptionalNumber(data.heapUsageRate),
    cpuUsage: toNumber(data.cpuUsage),
    loadAverage: toNumber(data.loadAverage),
    diskUsage: toNumber(data.diskUsage),
    gcStatus: toOptionalString(data.gcStatus),
    youngGcCount: toOptionalNumber(data.youngGcCount),
    fullGcCount: toOptionalNumber(data.fullGcCount),
    gcTotalTimeMs: toOptionalNumber(data.gcTotalTimeMs),
  };
}
