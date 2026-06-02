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

/** 接口监控虚拟数据（布局预览，分页每页 10 条） */
export function getApiMonitorMockData(): ApiMonitorVo {
  const apiList: ApiPerfItem[] = [
    { id: '1', apiPath: '/api/inventory/list', requestCount: 1250, successCount: 1240, failCount: 10, avgTime: 85, status: 'NORMAL' },
    { id: '2', apiPath: '/api/order/create', requestCount: 980, successCount: 965, failCount: 15, avgTime: 120, status: 'NORMAL' },
    { id: '3', apiPath: '/api/product/search', requestCount: 2100, successCount: 2080, failCount: 20, avgTime: 65, status: 'NORMAL' },
    { id: '4', apiPath: '/api/user/login', requestCount: 3200, successCount: 3180, failCount: 20, avgTime: 45, status: 'NORMAL' },
    { id: '5', apiPath: '/api/report/export', requestCount: 320, successCount: 280, failCount: 40, avgTime: 850, status: 'SLOW' },
    { id: '6', apiPath: '/api/stock/sync', requestCount: 560, successCount: 520, failCount: 40, avgTime: 210, status: 'NORMAL' },
    { id: '7', apiPath: '/api/payment/callback', requestCount: 890, successCount: 870, failCount: 20, avgTime: 95, status: 'NORMAL' },
    { id: '8', apiPath: '/api/warehouse/inbound', requestCount: 430, successCount: 400, failCount: 30, avgTime: 380, status: 'SLOW' },
    { id: '9', apiPath: '/api/monitor/health', requestCount: 15000, successCount: 14990, failCount: 10, avgTime: 12, status: 'NORMAL' },
    { id: '10', apiPath: '/api/notify/send', requestCount: 720, successCount: 650, failCount: 70, avgTime: 1200, status: 'ERROR' },
    { id: '11', apiPath: '/api/category/tree', requestCount: 1580, successCount: 1575, failCount: 5, avgTime: 55, status: 'NORMAL' },
    { id: '12', apiPath: '/api/supplier/list', requestCount: 640, successCount: 630, failCount: 10, avgTime: 140, status: 'NORMAL' },
    { id: '13', apiPath: '/api/transfer/approve', requestCount: 280, successCount: 260, failCount: 20, avgTime: 520, status: 'SLOW' },
    { id: '14', apiPath: '/api/dashboard/summary', requestCount: 4200, successCount: 4190, failCount: 10, avgTime: 78, status: 'NORMAL' },
    { id: '15', apiPath: '/api/file/upload', requestCount: 510, successCount: 480, failCount: 30, avgTime: 680, status: 'SLOW' },
    { id: '16', apiPath: '/api/role/permissions', requestCount: 390, successCount: 385, failCount: 5, avgTime: 42, status: 'NORMAL' },
    { id: '17', apiPath: '/api/audit/log', requestCount: 1100, successCount: 1090, failCount: 10, avgTime: 110, status: 'NORMAL' },
    { id: '18', apiPath: '/api/batch/import', requestCount: 95, successCount: 60, failCount: 35, avgTime: 2100, status: 'ERROR' },
  ].map((item, index) => ({
    ...item,
    lastAccessTime: `2026-06-02 ${String(9 + (index % 10)).padStart(2, '0')}:${String((index * 11) % 60).padStart(2, '0')}:00`,
  }));

  const totalRequests = apiList.reduce((s, i) => s + i.requestCount, 0);
  const successRequests = apiList.reduce((s, i) => s + i.successCount, 0);
  const failRequests = apiList.reduce((s, i) => s + i.failCount, 0);
  const avgResponseTime = Math.round(
    apiList.reduce((s, i) => s + i.avgTime * i.requestCount, 0) / totalRequests
  );

  const requestTrend: ApiRequestTrendPoint[] = [
    { time: '00:00', requestCount: 420 },
    { time: '04:00', requestCount: 280 },
    { time: '08:00', requestCount: 1250 },
    { time: '12:00', requestCount: 2100 },
    { time: '16:00', requestCount: 1850 },
    { time: '20:00', requestCount: 980 },
  ];

  return {
    summary: { totalRequests, successRequests, failRequests, avgResponseTime },
    apiList,
    requestTrend,
  };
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
