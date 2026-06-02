import type { ApiMonitorSummary, ApiMonitorVo, ApiPerfItem, ApiRequestTrendPoint } from '@/api';
import { API_AVG_TIME_COLORS, API_STATUS_MAP } from '../shared/constants';
import { formatPercent } from '../shared/utils';

export function getApiStatusMeta(status: string) {
  const key = status?.toUpperCase();
  return API_STATUS_MAP[key] || { text: status || '-', color: 'default' as const };
}

export function countErrorApis(list?: ApiPerfItem[]) {
  if (!Array.isArray(list)) return 0;
  return list.filter((item) => item.status?.toUpperCase() === 'ERROR').length;
}

export function findSlowestApi(list?: ApiPerfItem[]): ApiPerfItem | null {
  if (!Array.isArray(list) || !list.length) return null;
  return list.reduce((slowest, item) => (item.avgTime > slowest.avgTime ? item : slowest));
}

export function computeApiItemSuccessRate(item: ApiPerfItem): number {
  if (!item.requestCount) return 0;
  return Math.round((item.successCount / item.requestCount) * 10000) / 100;
}

export function formatApiItemSuccessRate(item: ApiPerfItem) {
  return formatPercent(computeApiItemSuccessRate(item), 2);
}

export function getAvgTimeTextColor(ms: number): string | undefined {
  if (!Number.isFinite(ms)) return undefined;
  if (ms < 100) return API_AVG_TIME_COLORS.fast;
  if (ms < 300) return API_AVG_TIME_COLORS.normal;
  if (ms < 500) return API_AVG_TIME_COLORS.slow;
  return API_AVG_TIME_COLORS.critical;
}

export function formatLastAccessTime(value?: string) {
  if (!value) return '-';
  return value.replace('T', ' ').slice(0, 19);
}

function toRecordArray(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? (value as Record<string, unknown>[]) : [];
}

export function normalizeApiMonitor(data: Record<string, unknown>): ApiMonitorVo {
  const summaryRaw = (data.summary as Record<string, unknown>) || {};
  const apiListRaw = data.apiList ?? data.list ?? data.records;
  const requestTrendRaw = data.requestTrend ?? data.trend;
  const apiList = toRecordArray(apiListRaw);
  const requestTrend = toRecordArray(requestTrendRaw);

  const summary: ApiMonitorSummary = {
    totalRequests: Number(summaryRaw.totalRequests ?? data.totalRequests ?? 0),
    successRequests: Number(summaryRaw.successRequests ?? data.successRequests ?? 0),
    failRequests: Number(summaryRaw.failRequests ?? data.failRequests ?? 0),
    avgResponseTime: Number(summaryRaw.avgResponseTime ?? data.avgResponseTime ?? 0),
  };

  return {
    summary,
    apiList: apiList.map(
      (item, index): ApiPerfItem => ({
        id: String(item.id ?? index),
        apiPath: String(item.apiPath ?? ''),
        requestCount: Number(item.requestCount ?? 0),
        successCount: Number(item.successCount ?? 0),
        failCount: Number(item.failCount ?? 0),
        avgTime: Number(item.avgTime ?? 0),
        status: String(item.status ?? 'NORMAL'),
        lastAccessTime:
          item.lastAccessTime != null
            ? String(item.lastAccessTime)
            : item.lastVisitTime != null
              ? String(item.lastVisitTime)
              : undefined,
      })
    ),
    requestTrend: requestTrend.map(
      (item): ApiRequestTrendPoint => ({
        time: String(item.time ?? ''),
        requestCount: Number(item.requestCount ?? 0),
      })
    ),
  };
}

export function computeApiSuccessRate(summary: ApiMonitorSummary): number {
  if (!summary.totalRequests) return 0;
  return (summary.successRequests / summary.totalRequests) * 100;
}

export function computeApiTps(summary: ApiMonitorSummary, trend: ApiRequestTrendPoint[]): number {
  if (!trend.length) return summary.totalRequests > 0 ? Math.round(summary.totalRequests / 3600) : 0;
  const total = trend.reduce((s, p) => s + p.requestCount, 0);
  const hours = trend.length;
  return hours > 0 ? Math.round(total / (hours * 3600)) || Math.round(total / hours) : 0;
}
