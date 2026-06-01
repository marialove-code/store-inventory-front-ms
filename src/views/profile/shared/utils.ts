import type { DataNode } from 'antd/es/tree';
import type { Dayjs } from 'dayjs';
import type { LoginLogItem, OperLogItem } from './types';

/** 无头像时的默认网络占位图（阳光可爱风格） */
export const DEFAULT_PROFILE_AVATAR =
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=384&h=384&fit=crop&crop=faces&auto=format';

/** 解析展示用头像：优先用户头像，否则使用默认网络图 */
export function resolveProfileAvatar(avatar?: string | null) {
  return avatar?.trim() || DEFAULT_PROFILE_AVATAR;
}

/** 统计菜单树叶子节点数量（用于展示，不新增数据字段） */
export function countMenuTreeLeaves(nodes: DataNode[]): number {
  return nodes.reduce((sum, node) => {
    if (node.children?.length) {
      return sum + countMenuTreeLeaves(node.children);
    }
    return sum + 1;
  }, 0);
}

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
