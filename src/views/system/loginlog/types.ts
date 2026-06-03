import type { Dayjs } from 'dayjs';

/** 登录状态（前端展示用，后端 loginStatus：0失败 1成功） */
export type LoginStatusValue = 'SUCCESS' | 'FAIL';

/** 时间范围快捷选项 */
export type LoginTimePreset = '7d' | '30d' | 'custom';

/** 系统登录日志（对齐后端 SysLoginLog） */
export interface SystemLoginLogItem {
  id: string;
  userId?: string;
  userName: string;
  nickName: string;
  loginIp: string;
  loginAddress: string;
  browser: string;
  operatingSystem: string;
  loginStatus: LoginStatusValue;
  failReason?: string;
  userAgent?: string;
  loginTime: string;
  createdTime?: string;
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
