import dayjs from 'dayjs';
import { SENSITIVE_OPERATE_TYPES } from './constants';
import type { OperLogSearchParams, SystemOperLogItem } from './types';

export function filterOperLogs(
  list: SystemOperLogItem[],
  params: OperLogSearchParams
): SystemOperLogItem[] {
  let result = [...list];

  if (params.userName.trim()) {
    const kw = params.userName.trim().toLowerCase();
    result = result.filter((r) => r.userName.toLowerCase().includes(kw));
  }
  if (params.module) {
    result = result.filter((r) => r.module === params.module);
  }
  if (params.operateType) {
    result = result.filter((r) => r.operateType === params.operateType);
  }
  if (params.operateStatus) {
    result = result.filter((r) => r.operateStatus === params.operateStatus);
  }
  if (params.timeRange?.[0] && params.timeRange?.[1]) {
    const start = params.timeRange[0].startOf('day').valueOf();
    const end = params.timeRange[1].endOf('day').valueOf();
    result = result.filter((r) => {
      const t = dayjs(r.operateTime).valueOf();
      return !Number.isNaN(t) && t >= start && t <= end;
    });
  }

  return result.sort((a, b) => dayjs(b.operateTime).valueOf() - dayjs(a.operateTime).valueOf());
}

/** 敏感操作：修改、删除类 */
export function isSensitiveOperLog(record: SystemOperLogItem): boolean {
  return SENSITIVE_OPERATE_TYPES.includes(record.operateType);
}

export function exportOperLogsCsv(list: SystemOperLogItem[]) {
  const header = [
    '用户账号',
    '用户昵称',
    '操作模块',
    '操作类型',
    '请求接口',
    '请求方法',
    '操作状态',
    '耗时(ms)',
    '操作IP',
    '操作时间',
  ];
  const rows = list.map((r) =>
    [
      r.userName,
      r.nickName,
      r.module,
      r.operateType,
      r.requestUrl,
      r.requestMethod,
      r.operateStatus === 'SUCCESS' ? '成功' : '失败',
      r.costTime,
      r.operateIp,
      r.operateTime,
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
  a.download = `操作日志_${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/** 转为后端 list 接口查询参数（预留） */
export function toOperLogListParams(
  params: OperLogSearchParams,
  pageNum: number,
  pageSize: number
) {
  const range = params.timeRange;
  return {
    userName: params.userName.trim() || undefined,
    module: params.module,
    operateType: params.operateType,
    operateStatus:
      params.operateStatus === 'SUCCESS' ? 1 : params.operateStatus === 'FAIL' ? 0 : undefined,
    beginTime: range?.[0]?.format('YYYY-MM-DD HH:mm:ss'),
    endTime: range?.[1]?.format('YYYY-MM-DD HH:mm:ss'),
    pageNum,
    pageSize,
  };
}

export function formatCostTime(ms: number): string {
  if (ms >= 1000) {
    return `${(ms / 1000).toFixed(2)}s`;
  }
  return `${ms} ms`;
}
