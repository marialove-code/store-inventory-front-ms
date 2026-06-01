import { useState } from 'react';
import { Modal, message } from 'antd';
import {
  mockBasicInfo,
  mockLoginLogs,
  mockPermissionInfo,
  mockSecurityInfo,
  mockWorkbenchStats,
} from '../../shared/mockData';
import type { ProfileBasicInfo, ProfileSecurityInfo } from '../../shared/types';

export function useProfileInfoPage() {
  const [basicInfo, setBasicInfo] = useState<ProfileBasicInfo>({ ...mockBasicInfo });
  const [securityInfo, setSecurityInfo] = useState<ProfileSecurityInfo>({ ...mockSecurityInfo });

  const workbenchStats = mockWorkbenchStats;
  const permissionInfo = mockPermissionInfo;
  const recentLoginLogs = mockLoginLogs.slice(0, 3);

  const handleLogoutAllDevices = () => {
    Modal.confirm({
      title: '一键下线全部设备',
      content: '确定将当前账号在所有终端的设备会话全部下线吗？',
      onOk: () => {
        setSecurityInfo((prev) => ({ ...prev, onlineDeviceCount: 1 }));
        message.success('已下线其他设备，当前会话保留（模拟）');
      },
    });
  };

  return {
    basicInfo,
    securityInfo,
    workbenchStats,
    permissionInfo,
    recentLoginLogs,
    handleLogoutAllDevices,
  };
}
