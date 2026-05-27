import type { ApiMonitorSummary, ApiMonitorVo, ApiPerfItem, ApiRequestTrendPoint } from '@/api';

export function normalizeApiMonitor(data: Record<string, unknown>): ApiMonitorVo {
  const summaryRaw = (data.summary as Record<string, unknown>) || {};
  const apiList = (data.apiList as Record<string, unknown>[] | undefined) || [];
  const requestTrend = (data.requestTrend as Record<string, unknown>[] | undefined) || [];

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
