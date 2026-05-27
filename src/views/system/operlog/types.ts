import type { Dayjs } from 'dayjs';

export type OperateStatusValue = 'SUCCESS' | 'FAIL';

export type OperateModuleValue = '商品管理' | '库存管理' | '订单管理' | '系统管理';

export type OperateTypeValue = '新增' | '修改' | '删除' | '查询' | '导出';

/** 系统操作日志 */
export interface SystemOperLogItem {
  id: string;
  userName: string;
  nickName: string;
  module: OperateModuleValue;
  operateType: OperateTypeValue;
  requestUrl: string;
  requestMethod: 'GET' | 'POST' | 'PUT' | 'DELETE';
  operateStatus: OperateStatusValue;
  costTime: number;
  operateIp: string;
  operateTime: string;
  requestParams?: string;
  responseMsg?: string;
}

export interface OperLogSearchParams {
  userName: string;
  module?: OperateModuleValue;
  operateType?: OperateTypeValue;
  operateStatus?: OperateStatusValue;
  timeRange: [Dayjs, Dayjs] | null;
}

export const initialOperLogSearchParams = (): OperLogSearchParams => ({
  userName: '',
  module: undefined,
  operateType: undefined,
  operateStatus: undefined,
  timeRange: null,
});
