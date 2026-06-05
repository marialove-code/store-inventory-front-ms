import {
  authApi,
  loginLogApi,
  menuApi,
  profileApi,
  roleApi,
  TokenService,
  userApi,
} from '@/api';
import type { SysRoleVo } from '@/api/types/role';
import type { ProfileOverviewVo } from '@/api/types/profile';
import { normalizeLoginLogItem } from '@/views/system/loginlog/utils';
import {
  convertBackendMenuToTree,
  formatJwtRemaining,
  mapUserStatusToAccountStatus,
  normalizeBasicInfo,
  normalizeProfileLoginLog,
  normalizeProfileOverview,
  normalizeSecurityInfo,
  normalizeWorkbenchStats,
} from './normalize';
import type {
  LoginLogItem,
  ProfileBasicInfo,
  ProfilePermissionInfo,
  ProfileSecurityInfo,
  ProfileWorkbenchStats,
} from './types';
import { countMenuTreeLeaves } from './utils';

export interface ProfilePageData {
  basicInfo: ProfileBasicInfo;
  securityInfo: ProfileSecurityInfo;
  permissionInfo: ProfilePermissionInfo;
  workbenchStats: ProfileWorkbenchStats;
  recentLoginLogs: LoginLogItem[];
}

function toRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

function unwrapData<T>(res: { code?: number; data?: T } | T | null | undefined): T | null {
  if (!res) return null;
  if (typeof res === 'object' && res !== null && 'code' in res) {
    const wrapped = res as { code?: number; data?: T };
    if (wrapped.code === 200) return wrapped.data ?? null;
    return null;
  }
  return res as T;
}

function resolveRoleNames(roleIds: string[], allRoles: SysRoleVo[]): string[] {
  if (!roleIds.length) return [];
  const roleMap = new Map(allRoles.map((role) => [String(role.id), role.roleName]));
  return roleIds.map((id) => roleMap.get(String(id))).filter(Boolean) as string[];
}

/** 聚合接口不可用时，组合已有接口拉取个人主页数据 */
async function loadProfileFromLegacyApis(): Promise<ProfilePageData> {
  const currentRes = await authApi.getCurrent();
  const current = unwrapData(currentRes);
  if (!current?.id) {
    throw new Error('未获取到当前用户信息');
  }

  const userId = String(current.id);

  const [userRes, roleIdsRes, rolesRes, menuRes, loginRes] = await Promise.all([
    userApi.getById(userId),
    userApi.getRoleIds(userId),
    roleApi.listAll(),
    menuApi.getAll(),
    loginLogApi.myList({ pageNum: 1, pageSize: 3 }),
  ]);

  const userDetail = toRecord(unwrapData(userRes));
  const roleIds = (unwrapData(roleIdsRes) ?? []).map(String);
  const allRoles = (unwrapData(rolesRes) ?? []) as SysRoleVo[];
  const roleNames = resolveRoleNames(roleIds, allRoles);
  const menuData = unwrapData(menuRes);
  const menuTree = convertBackendMenuToTree(
    Array.isArray(menuData) ? (menuData as Parameters<typeof convertBackendMenuToTree>[0]) : []
  );

  const loginPage = unwrapData(loginRes);
  const loginRecords = Array.isArray(loginPage?.records) ? loginPage.records : [];
  const recentLoginLogs = loginRecords.map((item) =>
    normalizeProfileLoginLog(normalizeLoginLogItem(toRecord(item)))
  );

  const latestLogin = recentLoginLogs.find((item) => item.loginStatus === 'SUCCESS') ?? recentLoginLogs[0];
  const permissionTotal =
    current.permissions?.length || countMenuTreeLeaves(menuTree);

  const basicInfo = normalizeBasicInfo({
    avatar: String(userDetail.avatar ?? current.avatar ?? ''),
    username: String(userDetail.nickName ?? userDetail.nick_name ?? current.nickName ?? '-'),
    account: String(userDetail.userName ?? userDetail.user_name ?? current.userName ?? '-'),
    phone: String(userDetail.phone ?? ''),
    email: String(userDetail.email ?? ''),
    roleName: roleNames[0] ?? '-',
    accountStatus: mapUserStatusToAccountStatus(userDetail.status),
    createTime: userDetail.createTime ?? userDetail.create_time,
    lastLoginTime: latestLogin?.loginTime ?? '-',
    sex: userDetail.sex,
    age: userDetail.age,
  });

  const securityInfo = normalizeSecurityInfo(
    {},
    {
      onlineDeviceCount: 1,
      recentLoginIp: latestLogin?.loginIp,
      loginAddress: latestLogin?.loginAddress,
    }
  );
  securityInfo.jwtExpireTime = formatJwtRemaining(TokenService.getToken());
  securityInfo.tokenStatus = TokenService.getToken() ? '有效' : '无效';

  const permissionInfo: ProfilePermissionInfo = {
    roleNames: roleNames.length ? roleNames : current.roles ?? [],
    menuTree,
  };

  return {
    basicInfo,
    securityInfo,
    permissionInfo,
    workbenchStats: normalizeWorkbenchStats(undefined, permissionTotal),
    recentLoginLogs,
  };
}

/** 加载个人主页数据：优先聚合接口，失败则回退组合接口 */
export async function loadProfileData(): Promise<ProfilePageData> {
  try {
    const res = await profileApi.getOverview();
    const data = unwrapData<ProfileOverviewVo>(res);
    if (data) {
      return normalizeProfileOverview(data);
    }
  } catch {
    // 聚合接口未就绪时回退
  }

  return loadProfileFromLegacyApis();
}
