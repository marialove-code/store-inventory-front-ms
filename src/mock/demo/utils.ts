import type { PageResult } from '@/api/types/global';
import type { Result } from '@/api/types/global';

export function delay(ms = 320): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

export function ok<T>(data: T, message = '操作成功'): Result<T> {
  return { code: 200, message, data };
}

export function page<T>(
  records: T[],
  pageNum = 1,
  pageSize = 10
): PageResult<T> {
  const total = records.length;
  const start = (pageNum - 1) * pageSize;
  return {
    records: records.slice(start, start + pageSize),
    total,
    current: pageNum,
    size: pageSize,
  };
}

export function matchTimeRange(
  timeStr: string,
  startTime?: string,
  endTime?: string
): boolean {
  if (!startTime && !endTime) return true;
  const t = new Date(timeStr.replace(/-/g, '/')).getTime();
  if (Number.isNaN(t)) return true;
  if (startTime) {
    const s = new Date(startTime.replace(/-/g, '/')).getTime();
    if (!Number.isNaN(s) && t < s) return false;
  }
  if (endTime) {
    const e = new Date(endTime.replace(/-/g, '/')).getTime();
    if (!Number.isNaN(e) && t > e) return false;
  }
  return true;
}

export function includesKw(value: string, kw?: string): boolean {
  if (!kw?.trim()) return true;
  return value.toLowerCase().includes(kw.trim().toLowerCase());
}
