import type { OperLogSearchParams, OperateStatusValue, SystemOperLogItem } from './types';
import { SENSITIVE_OPERATION_TYPES } from './constants';

function toOperateStatus(value: unknown): OperateStatusValue {
  if (value === 0 || value === '0' || value === 'FAIL') return 'FAIL';
  return 'SUCCESS';
}

function formatDateTime(value: unknown): string {
  if (value == null || value === '') return '';
  if (typeof value === 'string') return value.replace('T', ' ').slice(0, 19);
  return String(value);
}

/** 归一化后端 SysOperationLog 字段 */
export function normalizeOperLogItem(raw: Record<string, unknown>): SystemOperLogItem {
  return {
    id: String(raw.id ?? ''),
    username: String(raw.username ?? raw.userName ?? ''),
    title: String(raw.title ?? raw.module ?? ''),
    operationType: String(raw.operationType ?? raw.operateType ?? ''),
    requestMethod: String(raw.requestMethod ?? ''),
    requestUri: String(raw.requestUri ?? raw.requestUrl ?? ''),
    ipAddress: String(raw.ipAddress ?? raw.operateIp ?? raw.loginIp ?? ''),
    browser: raw.browser != null ? String(raw.browser) : undefined,
    operatingSystem:
      raw.operatingSystem != null
        ? String(raw.operatingSystem)
        : raw.operating_system != null
          ? String(raw.operating_system)
          : raw.os != null
            ? String(raw.os)
            : undefined,
    requestParams:
      raw.requestParams != null
        ? String(raw.requestParams)
        : undefined,
    operateStatus: toOperateStatus(raw.operateStatus),
    errorMessage:
      raw.errorMessage != null
        ? String(raw.errorMessage)
        : raw.responseMsg != null
          ? String(raw.responseMsg)
          : undefined,
    createTime: formatDateTime(raw.createTime ?? raw.operateTime),
    updateTime: formatDateTime(raw.updateTime) || undefined,
  };
}

/** 敏感操作：删除、修改类 */
export function isSensitiveOperLog(record: SystemOperLogItem): boolean {
  return SENSITIVE_OPERATION_TYPES.includes(record.operationType);
}

/** 转为后端 list 接口查询参数 */
export function toOperLogListParams(
  params: OperLogSearchParams,
  pageNum: number,
  pageSize: number
) {
  const range = params.timeRange;
  return {
    username: params.username.trim() || undefined,
    title: params.title.trim() || undefined,
    operationType: params.operationType.trim() || undefined,
    operateStatus:
      params.operateStatus === 'SUCCESS' ? 1 : params.operateStatus === 'FAIL' ? 0 : undefined,
    beginTime: range?.[0]?.format('YYYY-MM-DD HH:mm:ss'),
    endTime: range?.[1]?.format('YYYY-MM-DD HH:mm:ss'),
    pageNum,
    pageSize,
  };
}

/** 转为后端 export 接口查询参数（不含分页） */
export function toOperLogExportParams(params: OperLogSearchParams) {
  const range = params.timeRange;
  return {
    username: params.username.trim() || undefined,
    title: params.title.trim() || undefined,
    operationType: params.operationType.trim() || undefined,
    operateStatus:
      params.operateStatus === 'SUCCESS' ? 1 : params.operateStatus === 'FAIL' ? 0 : undefined,
    beginTime: range?.[0]?.format('YYYY-MM-DD HH:mm:ss'),
    endTime: range?.[1]?.format('YYYY-MM-DD HH:mm:ss'),
  };
}
