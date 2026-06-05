import type { DataNode } from 'antd/es/tree';
import { TokenService } from '@/api';
import type {
  ProfileBasicInfoVo,
  ProfileLoginLogVo,
  ProfileOverviewVo,
  ProfilePermissionInfoVo,
  ProfileSecurityInfoVo,
  ProfileWorkbenchStatsVo,
} from '@/api/types/profile';
import { normalizeLoginLogItem } from '@/views/system/loginlog/utils';
import type {
  LoginLogItem,
  ProfileBasicInfo,
  ProfilePermissionInfo,
  ProfileSecurityInfo,
  ProfileWorkbenchStats,
} from './types';
import { countMenuTreeLeaves, formatAgeLabel, formatSexLabel } from './utils';

interface BackendMenu {
  id?: number | string;
  permName?: string;
  path?: string;
  children?: BackendMenu[];
}

function toRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

function formatDateTime(value: unknown): string {
  if (value == null || value === '') return '-';
  if (typeof value === 'string') return value.replace('T', ' ').slice(0, 19);
  return String(value);
}

function toLoginStatus(value: unknown): 'SUCCESS' | 'FAIL' {
  if (value === 0 || value === '0' || value === 'FAIL') return 'FAIL';
  return 'SUCCESS';
}

/** 用户 status 数字 → 账号状态枚举 */
export function mapUserStatusToAccountStatus(status: unknown): string {
  if (status === 0 || status === '0' || status === 'DISABLED') return 'DISABLED';
  if (status === 2 || status === '2' || status === 'LOCKED') return 'LOCKED';
  return 'NORMAL';
}

/** 解析 JWT 剩余有效期文案 */
export function formatJwtRemaining(token?: string | null): string {
  if (!token) return '-';
  try {
    const parts = token.split('.');
    if (parts.length < 2) return '-';
    const payload = JSON.parse(atob(parts[1])) as { exp?: number };
    if (!payload.exp) return '-';
    const diff = payload.exp * 1000 - Date.now();
    if (diff <= 0) return '已过期';
    const hours = Math.floor(diff / 3_600_000);
    const mins = Math.floor((diff % 3_600_000) / 60_000);
    if (hours > 0) return `${hours} 小时 ${mins} 分`;
    return `${mins} 分`;
  } catch {
    return '-';
  }
}

/** 后端菜单 → Ant Design Tree */
export function convertBackendMenuToTree(menus: BackendMenu[]): DataNode[] {
  return menus.map((item) => {
    const rawPath = item.path || String(item.id ?? '');
    const key = rawPath.replace(/^\/+|\/+$/g, '');
    return {
      key,
      title: item.permName ?? key,
      children: item.children?.length ? convertBackendMenuToTree(item.children) : undefined,
    };
  });
}

function normalizeMenuTree(raw: unknown): DataNode[] {
  if (!Array.isArray(raw)) return [];
  return convertBackendMenuToTree(raw as BackendMenu[]);
}

export function normalizeBasicInfo(raw: ProfileBasicInfoVo | Record<string, unknown>): ProfileBasicInfo {
  const data = toRecord(raw);
  return {
    avatar: String(data.avatar ?? ''),
    username: String(data.username ?? data.nickName ?? data.nick_name ?? '-'),
    account: String(data.account ?? data.userName ?? data.user_name ?? '-'),
    phone: String(data.phone ?? ''),
    email: String(data.email ?? ''),
    roleName: String(data.roleName ?? data.role_name ?? '-'),
    accountStatus: String(data.accountStatus ?? data.account_status ?? 'NORMAL'),
    createTime: formatDateTime(data.createTime ?? data.create_time),
    lastLoginTime: formatDateTime(data.lastLoginTime ?? data.last_login_time),
    sex: formatSexLabel(data.sex),
    age: formatAgeLabel(data.age),
  };
}

export function normalizeSecurityInfo(
  raw: ProfileSecurityInfoVo | Record<string, unknown>,
  fallback?: Partial<ProfileSecurityInfo>
): ProfileSecurityInfo {
  const data = toRecord(raw);
  const token = TokenService.getToken();
  return {
    tokenStatus: String(data.tokenStatus ?? data.token_status ?? (token ? '有效' : '无效')),
    jwtExpireTime: String(
      data.jwtExpireTime ?? data.jwt_expire_time ?? formatJwtRemaining(token)
    ),
    onlineDeviceCount: Number(data.onlineDeviceCount ?? data.online_device_count ?? fallback?.onlineDeviceCount ?? 1),
    recentLoginIp: String(data.recentLoginIp ?? data.recent_login_ip ?? fallback?.recentLoginIp ?? '-'),
    loginAddress: String(data.loginAddress ?? data.login_address ?? fallback?.loginAddress ?? '-'),
  };
}

export function normalizeWorkbenchStats(
  raw: ProfileWorkbenchStatsVo | Record<string, unknown> | undefined,
  permissionTotal: number
): ProfileWorkbenchStats {
  const data = toRecord(raw);
  return {
    todayLoginCount: Number(data.todayLoginCount ?? data.today_login_count ?? 0),
    onlineUserCount: Number(data.onlineUserCount ?? data.online_user_count ?? 0),
    permissionTotal: Number(data.permissionTotal ?? data.permission_total ?? permissionTotal),
    systemRunTime: String(data.systemRunTime ?? data.system_run_time ?? '-'),
  };
}

export function normalizePermissionInfo(
  raw: ProfilePermissionInfoVo | Record<string, unknown>,
  fallbackMenuTree: DataNode[] = []
): ProfilePermissionInfo {
  const data = toRecord(raw);
  const roleNamesRaw = data.roleNames ?? data.role_names;
  const roleNames = Array.isArray(roleNamesRaw) ? roleNamesRaw.map(String) : [];
  const menuTree = normalizeMenuTree(data.menuTree ?? data.menu_tree);
  return {
    roleNames,
    menuTree: menuTree.length ? menuTree : fallbackMenuTree,
  };
}

export function normalizeProfileLoginLog(raw: ProfileLoginLogVo | Record<string, unknown>): LoginLogItem {
  const data = toRecord(raw);
  if (data.browser != null || data.operatingSystem != null || data.operating_system != null) {
    const normalized = normalizeLoginLogItem({
      id: data.id ?? '',
      browser: data.browser ?? '',
      operatingSystem: data.operatingSystem ?? data.operating_system ?? '',
      loginIp: data.loginIp ?? data.login_ip ?? '',
      loginAddress: data.loginAddress ?? data.login_address ?? '',
      loginTime: data.loginTime ?? data.login_time ?? '',
      loginStatus: data.loginStatus ?? data.login_status,
      userName: '',
      nickName: '',
    });
    return {
      id: normalized.id,
      loginTime: normalized.loginTime || '-',
      loginIp: normalized.loginIp || '-',
      deviceInfo: [normalized.operatingSystem, normalized.browser].filter(Boolean).join(' · ') || '-',
      loginAddress: normalized.loginAddress || '-',
      loginStatus: normalized.loginStatus,
    };
  }

  return {
    id: String(data.id ?? ''),
    loginTime: formatDateTime(data.loginTime ?? data.login_time),
    loginIp: String(data.loginIp ?? data.login_ip ?? '-'),
    deviceInfo: String(data.deviceInfo ?? data.device_info ?? '-'),
    loginAddress: String(data.loginAddress ?? data.login_address ?? '-'),
    loginStatus: toLoginStatus(data.loginStatus ?? data.login_status),
  };
}

/** 聚合接口响应 → 页面数据结构 */
export function normalizeProfileOverview(data: ProfileOverviewVo | Record<string, unknown>) {
  const raw = toRecord(data);
  const permissionInfo = normalizePermissionInfo(
    toRecord(raw.permissionInfo ?? raw.permission_info)
  );
  const permissionTotal =
    Number(
      toRecord(raw.workbenchStats ?? raw.workbench_stats).permissionTotal ??
        toRecord(raw.permissionInfo ?? raw.permission_info).permissionTotal ??
        countMenuTreeLeaves(permissionInfo.menuTree)
    ) || countMenuTreeLeaves(permissionInfo.menuTree);

  const recentRaw = raw.recentLoginLogs ?? raw.recent_login_logs;
  const recentLoginLogs = Array.isArray(recentRaw)
    ? recentRaw.map((item) => normalizeProfileLoginLog(toRecord(item)))
    : [];

  return {
    basicInfo: normalizeBasicInfo(toRecord(raw.basicInfo ?? raw.basic_info)),
    securityInfo: normalizeSecurityInfo(toRecord(raw.securityInfo ?? raw.security_info)),
    permissionInfo,
    workbenchStats: normalizeWorkbenchStats(
      toRecord(raw.workbenchStats ?? raw.workbench_stats),
      permissionTotal
    ),
    recentLoginLogs,
  };
}
