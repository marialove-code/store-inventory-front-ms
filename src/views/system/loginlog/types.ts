import type { Dayjs } from 'dayjs';

/** 登录状态 */
export type LoginStatusValue = 'SUCCESS' | 'FAIL';

/** 时间范围快捷选项 */
export type LoginTimePreset = '7d' | '30d' | 'custom';

/** 系统登录日志实体 */
export interface SystemLoginLogItem {
  id: string;
  userName: string;
  nickName: string;
  loginIp: string;
  loginAddress: string;
  deviceInfo: string;
  loginStatus: LoginStatusValue;
  failReason?: string;
  loginTime: string;
  /** 异常登录（异地、暴力尝试等） */
  abnormal?: boolean;
}

/** 查询条件 */
export interface LoginLogSearchParams {
  userName: string;
  nickName: string;
  loginIp: string;
  loginStatus?: LoginStatusValue;
  timePreset: LoginTimePreset;
  timeRange: [Dayjs, Dayjs] | null;
}

export const initialLoginLogSearchParams = (): LoginLogSearchParams => ({
  userName: '',
  nickName: '',
  loginIp: '',
  loginStatus: undefined,
  timePreset: '7d',
  timeRange: null,
});
