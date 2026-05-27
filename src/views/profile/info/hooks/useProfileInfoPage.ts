import { useState } from 'react';
import { Form, Modal, Upload, message } from 'antd';
import type { UploadProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import { TokenService } from '@/api';
import {
  mockBasicInfo,
  mockPermissionInfo,
  mockSecurityInfo,
  mockWorkbenchStats,
} from '../../shared/mockData';
import type { ProfileBasicInfo, ProfileSecurityInfo } from '../../shared/types';

export function useProfileInfoPage() {
  const navigate = useNavigate();

  const [basicInfo, setBasicInfo] = useState<ProfileBasicInfo>({ ...mockBasicInfo });
  const [securityInfo, setSecurityInfo] = useState<ProfileSecurityInfo>({ ...mockSecurityInfo });

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editForm] = Form.useForm();

  const [pwdModalOpen, setPwdModalOpen] = useState(false);
  const [pwdForm] = Form.useForm();
  const [pwdLoading, setPwdLoading] = useState(false);

  const workbenchStats = mockWorkbenchStats;
  const permissionInfo = mockPermissionInfo;

  const handleEditOpen = () => {
    editForm.setFieldsValue({
      username: basicInfo.username,
      phone: basicInfo.phone,
      email: basicInfo.email,
    });
    setEditModalOpen(true);
  };

  const handleEditSave = async () => {
    try {
      const values = await editForm.validateFields();
      setBasicInfo((prev) => ({
        ...prev,
        username: values.username,
        phone: values.phone,
        email: values.email,
      }));
      message.success('个人信息已更新（模拟）');
      setEditModalOpen(false);
    } catch {
      /* 校验失败 */
    }
  };

  const beforeAvatarUpload: UploadProps['beforeUpload'] = (file) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('仅支持上传图片');
      return Upload.LIST_IGNORE;
    }
    if (file.size > 2 * 1024 * 1024) {
      message.error('图片大小不能超过 2MB');
      return Upload.LIST_IGNORE;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setBasicInfo((prev) => ({ ...prev, avatar: reader.result as string }));
      message.success('头像已更新（模拟）');
    };
    reader.readAsDataURL(file);
    return false;
  };

  const handleChangePassword = async () => {
    try {
      const values = await pwdForm.validateFields();
      if (values.newPassword !== values.confirmPassword) {
        pwdForm.setFields([{ name: 'confirmPassword', errors: ['两次输入的密码不一致'] }]);
        return;
      }
      setPwdLoading(true);
      await new Promise((r) => setTimeout(r, 600));
      message.success('密码修改成功（模拟）');
      setPwdModalOpen(false);
      pwdForm.resetFields();
      Modal.info({
        title: '请重新登录',
        content: '密码已修改，系统将模拟强制退出，请使用新密码重新登录。',
        onOk: () => {
          TokenService.clear();
          navigate('/login', { replace: true });
        },
      });
    } catch {
      /* 校验失败 */
    } finally {
      setPwdLoading(false);
    }
  };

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
    editModalOpen,
    setEditModalOpen,
    editForm,
    pwdModalOpen,
    setPwdModalOpen,
    pwdForm,
    pwdLoading,
    handleEditOpen,
    handleEditSave,
    beforeAvatarUpload,
    handleChangePassword,
    handleLogoutAllDevices,
  };
}
