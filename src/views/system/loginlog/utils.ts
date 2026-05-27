import dayjs, { type Dayjs } from 'dayjs';
import type { LoginLogSearchParams, SystemLoginLogItem } from './types';

/** 根据快捷选项计算时间范围 */
export function resolveTimeRangeByPreset(
  preset: LoginLogSearchParams['timePreset'],
  customRange: [Dayjs, Dayjs] | null
): [Dayjs, Dayjs] | null {
  if (preset === 'custom') {
    return customRange?.[0] && customRange?.[1] ? customRange : null;
  }
  const end = dayjs().endOf('day');
  const days = preset === '7d' ? 7 : 30;
  return [end.subtract(days - 1, 'day').startOf('day'), end];
}

export function filterLoginLogs(
  list: SystemLoginLogItem[],
  params: LoginLogSearchParams
): SystemLoginLogItem[] {
  const range = resolveTimeRangeByPreset(params.timePreset, params.timeRange);
  let result = [...list];

  if (params.userName.trim()) {
    const kw = params.userName.trim().toLowerCase();
    result = result.filter((r) => r.userName.toLowerCase().includes(kw));
  }
  if (params.nickName.trim()) {
    const kw = params.nickName.trim();
    result = result.filter((r) => r.nickName.includes(kw));
  }
  if (params.loginIp.trim()) {
    const kw = params.loginIp.trim();
    result = result.filter((r) => r.loginIp.includes(kw));
  }
  if (params.loginStatus) {
    result = result.filter((r) => r.loginStatus === params.loginStatus);
  }
  if (range?.[0] && range?.[1]) {
    const start = range[0].startOf('day').valueOf();
    const end = range[1].endOf('day').valueOf();
    result = result.filter((r) => {
      const t = dayjs(r.loginTime).valueOf();
      return !Number.isNaN(t) && t >= start && t <= end;
    });
  }

  return result.sort((a, b) => dayjs(b.loginTime).valueOf() - dayjs(a.loginTime).valueOf());
}

/** 异常登录：失败或标记为 abnormal */
export function isAbnormalLogin(record: SystemLoginLogItem): boolean {
  return record.loginStatus === 'FAIL' || Boolean(record.abnormal);
}

export function exportLoginLogsCsv(list: SystemLoginLogItem[]) {
  const header = [
    '用户账号',
    '用户昵称',
    '登录IP',
    '登录地点',
    '浏览器/设备',
    '登录状态',
    '失败原因',
    '登录时间',
  ];
  const rows = list.map((r) =>
    [
      r.userName,
      r.nickName,
      r.loginIp,
      r.loginAddress,
      r.deviceInfo,
      r.loginStatus === 'SUCCESS' ? '成功' : '失败',
      r.failReason ?? '',
      r.loginTime,
    ]
      .map((c) => `"${String(c).replace(/"/g, '""')}"`)
      .join(',')
  );
  const bom = '\uFEFF';
  const csv = bom + [header.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `登录日志_${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/** 转为后端 list 接口查询参数（预留） */
export function toLoginLogListParams(
  params: LoginLogSearchParams,
  pageNum: number,
  pageSize: number
) {
  const range = resolveTimeRangeByPreset(params.timePreset, params.timeRange);
  return {
    userName: params.userName.trim() || undefined,
    nickName: params.nickName.trim() || undefined,
    loginIp: params.loginIp.trim() || undefined,
    loginStatus:
      params.loginStatus === 'SUCCESS' ? 1 : params.loginStatus === 'FAIL' ? 0 : undefined,
    beginTime: range?.[0]?.format('YYYY-MM-DD HH:mm:ss'),
    endTime: range?.[1]?.format('YYYY-MM-DD HH:mm:ss'),
    pageNum,
    pageSize,
  };
}
