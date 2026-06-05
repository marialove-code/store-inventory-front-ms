import { useCallback, useEffect, useState } from 'react';
import { Modal, message } from 'antd';
import { profileApi } from '@/api';
import { loadProfileData } from '../../shared/loadProfileData';
import type {
  LoginLogItem,
  ProfileBasicInfo,
  ProfilePermissionInfo,
  ProfileSecurityInfo,
  ProfileWorkbenchStats,
} from '../../shared/types';

const emptyBasicInfo: ProfileBasicInfo = {
  avatar: '',
  username: '-',
  account: '-',
  phone: '',
  email: '',
  roleName: '-',
  accountStatus: 'NORMAL',
  createTime: '-',
  lastLoginTime: '-',
  sex: '-',
  age: '-',
};

const emptySecurityInfo: ProfileSecurityInfo = {
  tokenStatus: '-',
  jwtExpireTime: '-',
  onlineDeviceCount: 0,
  recentLoginIp: '-',
  loginAddress: '-',
};

const emptyPermissionInfo: ProfilePermissionInfo = {
  roleNames: [],
  menuTree: [],
};

const emptyWorkbenchStats: ProfileWorkbenchStats = {
  todayLoginCount: 0,
  onlineUserCount: 0,
  permissionTotal: 0,
  systemRunTime: '-',
};

export function useProfileInfoPage() {
  const [loading, setLoading] = useState(true);
  const [basicInfo, setBasicInfo] = useState<ProfileBasicInfo>(emptyBasicInfo);
  const [securityInfo, setSecurityInfo] = useState<ProfileSecurityInfo>(emptySecurityInfo);
  const [workbenchStats, setWorkbenchStats] = useState<ProfileWorkbenchStats>(emptyWorkbenchStats);
  const [permissionInfo, setPermissionInfo] = useState<ProfilePermissionInfo>(emptyPermissionInfo);
  const [recentLoginLogs, setRecentLoginLogs] = useState<LoginLogItem[]>([]);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const data = await loadProfileData();
      setBasicInfo(data.basicInfo);
      setSecurityInfo(data.securityInfo);
      setWorkbenchStats(data.workbenchStats);
      setPermissionInfo(data.permissionInfo);
      setRecentLoginLogs(data.recentLoginLogs);
    } catch {
      message.error('加载个人主页数据失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    const onProfileUpdated = () => {
      void fetchProfile();
    };
    window.addEventListener('profile:basic-updated', onProfileUpdated);
    return () => window.removeEventListener('profile:basic-updated', onProfileUpdated);
  }, [fetchProfile]);

  const handleLogoutAllDevices = () => {
    Modal.confirm({
      title: '一键下线全部设备',
      content: '确定将当前账号在所有终端的设备会话全部下线吗？',
      onOk: async () => {
        try {
          const res = await profileApi.logoutAllDevices();
          if (res?.code === 200) {
            message.success('已下线其他设备，当前会话保留');
            setSecurityInfo((prev) => ({ ...prev, onlineDeviceCount: 1 }));
            return;
          }
          message.error(res?.message || '操作失败');
        } catch {
          message.error('一键下线失败');
        }
      },
    });
  };

  return {
    loading,
    basicInfo,
    securityInfo,
    workbenchStats,
    permissionInfo,
    recentLoginLogs,
    handleLogoutAllDevices,
    refreshProfile: fetchProfile,
  };
}
