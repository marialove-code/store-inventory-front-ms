import type { Dayjs } from 'dayjs';

/** 操作状态（前端展示，后端 operateStatus：0失败 1成功） */
export type OperateStatusValue = 'SUCCESS' | 'FAIL';

/** 系统操作日志（对齐 SysOperationLog） */
export interface SystemOperLogItem {
  id: string;
  username: string;
  title: string;
  operationType: string;
  requestMethod: string;
  requestUri: string;
  ipAddress: string;
  browser?: string;
  operatingSystem?: string;
  requestParams?: string;
  operateStatus: OperateStatusValue;
  errorMessage?: string;
  createTime: string;
  updateTime?: string;
}

export interface OperLogSearchParams {
  username: string;
  title: string;
  operationType: string;
  operateStatus?: OperateStatusValue;
  timeRange: [Dayjs, Dayjs] | null;
}

export const initialOperLogSearchParams = (): OperLogSearchParams => ({
  username: '',
  title: '',
  operationType: '',
  operateStatus: undefined,
  timeRange: null,
});
