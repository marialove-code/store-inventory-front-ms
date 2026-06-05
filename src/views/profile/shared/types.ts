import type { Dayjs } from 'dayjs';
import type { DataNode } from 'antd/es/tree';

/** 用户基础信息 */
export interface ProfileBasicInfo {
  avatar: string;
  username: string;
  account: string;
  phone: string;
  email: string;
  roleName: string;
  accountStatus: string;
  createTime: string;
  lastLoginTime: string;
  sex: string;
  age: string;
}

/** 账号安全 */
export interface ProfileSecurityInfo {
  tokenStatus: string;
  jwtExpireTime: string;
  onlineDeviceCount: number;
  recentLoginIp: string;
  loginAddress: string;
}

/** 工作台统计 */
export interface ProfileWorkbenchStats {
  todayLoginCount: number;
  onlineUserCount: number;
  permissionTotal: number;
  systemRunTime: string;
}

/** 登录日志 */
export interface LoginLogItem {
  id: string;
  loginTime: string;
  loginIp: string;
  deviceInfo: string;
  loginAddress: string;
  loginStatus: string;
}

/** 操作日志 */
export interface OperLogItem {
  id: string;
  operateTime: string;
  module: string;
  requestUrl: string;
  requestMethod: string;
  operateType: string;
  operateResult: string;
  requestParams?: string;
  responseMsg?: string;
}

export interface LoginLogSearchParams {
  timeRange?: [Dayjs, Dayjs] | null;
}

export interface OperLogSearchParams {
  timeRange?: [Dayjs, Dayjs] | null;
  module?: string;
  operateType?: string;
}

export interface ProfilePermissionInfo {
  roleNames: string[];
  menuTree: DataNode[];
}
