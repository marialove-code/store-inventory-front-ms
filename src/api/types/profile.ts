import type { DataNode } from 'antd/es/tree';

/** GET /profile/overview 聚合响应 */
export interface ProfileOverviewVo {
  basicInfo?: ProfileBasicInfoVo;
  securityInfo?: ProfileSecurityInfoVo;
  permissionInfo?: ProfilePermissionInfoVo;
  recentLoginLogs?: ProfileLoginLogVo[];
  workbenchStats?: ProfileWorkbenchStatsVo;
}

export interface ProfileBasicInfoVo {
  avatar?: string;
  username?: string;
  account?: string;
  phone?: string;
  email?: string;
  roleName?: string;
  accountStatus?: string;
  createTime?: string;
  lastLoginTime?: string;
  sex?: number | string;
  age?: number | string;
}

export interface ProfileSecurityInfoVo {
  tokenStatus?: string;
  jwtExpireTime?: string;
  onlineDeviceCount?: number;
  recentLoginIp?: string;
  loginAddress?: string;
}

export interface ProfileWorkbenchStatsVo {
  todayLoginCount?: number;
  onlineUserCount?: number;
  permissionTotal?: number;
  systemRunTime?: string;
}

export interface ProfileLoginLogVo {
  id?: string | number;
  loginTime?: string;
  loginIp?: string;
  deviceInfo?: string;
  browser?: string;
  operatingSystem?: string;
  loginAddress?: string;
  /** SUCCESS | FAIL 或 1/0 */
  loginStatus?: string | number;
}

export interface ProfilePermissionInfoVo {
  roleNames?: string[];
  permissionTotal?: number;
  menuTree?: DataNode[];
}

/** POST /profile/logout-all-devices 响应 */
export interface ProfileLogoutAllVo {
  kickedCount?: number;
}
