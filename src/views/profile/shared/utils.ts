import type { Dayjs } from 'dayjs';
import type { LoginLogItem, OperLogItem } from './types';

export function maskPhone(phone: string) {
  if (!phone || phone.length < 7) return phone || '-';
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
}

export function maskEmail(email: string) {
  if (!email || !email.includes('@')) return email || '-';
  const [name, domain] = email.split('@');
  const masked = name.length <= 1 ? '*' : `${name[0]}***`;
  return `${masked}@${domain}`;
}

export function filterByTimeRange<T extends Record<string, string>>(
  list: T[],
  timeField: keyof T,
  timeRange?: [Dayjs, Dayjs] | null
) {
  if (!timeRange?.[0] || !timeRange?.[1]) return list;
  const start = timeRange[0].startOf('day').valueOf();
  const end = timeRange[1].endOf('day').valueOf();
  return list.filter((item) => {
    const t = new Date(String(item[timeField])).getTime();
    return !Number.isNaN(t) && t >= start && t <= end;
  });
}

export function filterLoginLogs(list: LoginLogItem[], timeRange?: [Dayjs, Dayjs] | null) {
  return filterByTimeRange(list, 'loginTime', timeRange);
}

export function filterOperLogs(
  list: OperLogItem[],
  opts: { timeRange?: [Dayjs, Dayjs] | null; module?: string; operateType?: string }
) {
  let result = filterByTimeRange(list, 'operateTime', opts.timeRange);
  if (opts.module) result = result.filter((r) => r.module === opts.module);
  if (opts.operateType) result = result.filter((r) => r.operateType === opts.operateType);
  return result;
}

export function exportOperLogsCsv(list: OperLogItem[]) {
  const header = ['操作时间', '操作模块', '请求接口', '请求方式', '操作类型', '操作结果'];
  const rows = list.map((r) =>
    [r.operateTime, r.module, r.requestUrl, r.requestMethod, r.operateType, r.operateResult === 'SUCCESS' ? '成功' : '失败']
      .map((c) => `"${String(c).replace(/"/g, '""')}"`)
      .join(',')
  );
  const bom = '\uFEFF';
  const csv = bom + [header.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `操作日志_${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function isAbnormalLogin(record: LoginLogItem) {
  return record.loginStatus !== 'SUCCESS';
}
