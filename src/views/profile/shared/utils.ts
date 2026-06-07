import type { DataNode } from 'antd/es/tree';
import type { Dayjs } from 'dayjs';
import type { ProfileFormInitialValues } from '@/contexts';
import type { LoginLogItem, OperLogItem, ProfileBasicInfo } from './types';
import { resolveUploadUrl } from '@/utils/common';

/** 基础信息卡片头像地址：无有效地址时返回 undefined，由组件展示浅灰默认头像 */
export function getProfileAvatarSrc(avatar?: string | null): string | undefined {
  const src = avatar?.trim();
  if (!src) return undefined;
  return resolveUploadUrl(src) ?? src;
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

/** 性别展示（与弹窗表单：0未知 1男 2女） */
export function formatSexLabel(sex: unknown): string {
  if (sex === 1 || sex === '1' || sex === '男') return '男';
  if (sex === 2 || sex === '2' || sex === '女') return '女';
  if (sex === 0 || sex === '0' || sex === '未知') return '未知';
  return sex != null && sex !== '' ? String(sex) : '-';
}

export function formatAgeLabel(age: unknown): string {
  if (age == null || age === '') return '-';
  return String(age);
}

/** 性别展示文案 → 弹窗 Select 数值（0未知 1男 2女） */
export function parseSexToFormValue(sex: unknown): number {
  const raw = String(sex ?? '').trim();
  const upper = raw.toUpperCase();
  if (raw === '男' || raw === '1' || upper === 'M') return 1;
  if (raw === '女' || raw === '2' || upper === 'F') return 2;
  return 0;
}

/** 基础信息卡片 → 个人信息弹窗表单初始值 */
export function basicInfoToProfileFormValues(basicInfo: ProfileBasicInfo): ProfileFormInitialValues {
  const ageRaw = basicInfo.age;
  const ageNum =
    ageRaw != null && ageRaw !== '' && ageRaw !== '-' ? Number(ageRaw) : undefined;

  return {
    avatar: basicInfo.avatar || '',
    nickName: basicInfo.username && basicInfo.username !== '-' ? basicInfo.username : '',
    sex: parseSexToFormValue(basicInfo.sex),
    age: ageNum != null && Number.isFinite(ageNum) ? ageNum : undefined,
    phone: basicInfo.phone || '',
    email: basicInfo.email || '',
  };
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
