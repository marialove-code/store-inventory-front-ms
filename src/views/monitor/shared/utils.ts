import type { Dayjs } from 'dayjs';
import type { MetricTrendPoint } from '@/api';

export function buildTimeRange(times?: [Dayjs, Dayjs] | null) {
  if (!times?.[0] || !times?.[1]) return {};
  return {
    startTime: times[0].startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endTime: times[1].endOf('day').format('YYYY-MM-DD HH:mm:ss'),
  };
}

export function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes < 0) return '-';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(2)} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
}

export function formatPercent(value: number, digits = 2) {
  if (!Number.isFinite(value)) return '-';
  return `${value.toFixed(digits)}%`;
}

export function formatMb(mb: number, digits = 2) {
  if (!Number.isFinite(mb)) return '-';
  return `${mb.toFixed(digits)} MB`;
}

/** 监控数值保留小数位（默认 2 位，与后端 Double 一致） */
export function formatDecimal(value: number, digits = 2) {
  if (!Number.isFinite(value)) return '-';
  return value.toFixed(digits);
}

export function formatMs(ms: number) {
  if (!Number.isFinite(ms)) return '-';
  return `${ms.toFixed(0)} ms`;
}

export function normalizeTrend(
  trend: MetricTrendPoint[] | undefined,
  fallbackValue: number,
  fallbackLabel = '当前'
): MetricTrendPoint[] {
  if (trend?.length) return trend;
  return [{ time: fallbackLabel, value: fallbackValue }];
}

export function statusTagColor(status: string) {
  const s = status?.toUpperCase();
  if (s === 'UP' || s === 'RUNNING' || s === 'ONLINE' || s === 'NORMAL' || s === 'OK') return 'success';
  if (s === 'DOWN' || s === 'OFFLINE' || s === 'ERROR' || s === 'FAIL') return 'error';
  if (s === 'WARN' || s === 'WARNING') return 'warning';
  return 'default';
}

/** 解析运行时长字符串为分钟数（用于派生指标） */
export function parseUptimeMinutes(uptime: string): number {
  if (!uptime) return 60;
  const day = uptime.match(/(\d+)\s*天/);
  const hour = uptime.match(/(\d+)\s*小时/);
  const min = uptime.match(/(\d+)\s*分/);
  let total = 0;
  if (day) total += Number(day[1]) * 24 * 60;
  if (hour) total += Number(hour[1]) * 60;
  if (min) total += Number(min[1]);
  if (!total && /^\d+$/.test(uptime.trim())) total = Number(uptime);
  return total > 0 ? total : 60;
}
