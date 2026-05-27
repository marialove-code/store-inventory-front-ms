import { useState, useEffect, useRef } from 'react';
import { message, Modal } from 'antd';
import { userApi, roleApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import type { User, Role } from '../types';

export function useUserPage() {
  const canList = usePermission(PERMISSIONS.USER.LIST);
  const canEdit = usePermission(PERMISSIONS.USER.EDIT);
  const canDelete = usePermission(PERMISSIONS.USER.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.USER.BATCH_DELETE);
  const canAssign = usePermission(PERMISSIONS.USER.ASSIGN);
  const canResetPwd = usePermission(PERMISSIONS.USER.RESET_PWD);
  const canChangeStatus = usePermission(PERMISSIONS.USER.STATUS);

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const [roleModalVisible, setRoleModalVisible] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [allRoles, setAllRoles] = useState<Role[]>([]);
  const [checkedRoleIds, setCheckedRoleIds] = useState<React.Key[]>([]);
  const [roleLoading, setRoleLoading] = useState(false);

  const dataFetchedRef = useRef(false);

  const loadUsers = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res: any = await userApi.getList({
        keyword: searchParams.keyword,
        pageNum,
        pageSize,
      });

      if (res?.code === 200) {
        const pageData = res.data;
        setUsers(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取数据失败');
      }
    } catch (err: any) {
      console.error('Fetch Error:', err);
      message.error('加载用户列表失败，请检查网络或登录状态');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadUsers();
  }, [canList]);

  const handleSearch = () => {
    loadUsers(1, pagination.pageSize);
  };

  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setSelectedRowKeys([]);
    loadUsers(1, pagination.pageSize);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该用户吗？此操作不可恢复。',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await userApi.remove(id);
          message.success('删除成功');
          loadUsers(pagination.current, pagination.pageSize);
        } catch (err: any) {
          message.error('删除失败');
        }
      },
    });
  };

  const handleBatchDelete = () => {
    Modal.confirm({
      title: '批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个用户吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await userApi.batchRemove(selectedRowKeys as string[]);
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadUsers(1, pagination.pageSize);
        } catch (err: any) {
          message.error('批量删除失败');
        }
      },
    });
  };

  const handleResetPwd = (id: string) => {
    Modal.confirm({
      title: '重置密码',
      content: '确定将密码重置为 123456 吗？',
      onOk: async () => {
        try {
          await userApi.resetPassword(id);
          message.success('密码重置成功');
        } catch (err: any) {
          message.error('重置失败');
        }
      },
    });
  };

  const handleStatusChange = async (id: string, status: number) => {
    try {
      await userApi.updateStatus(id, status);
      message.success('状态更新成功');
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
    } catch (err: any) {
      message.error('状态修改失败');
    }
  };

  const handleOpenRoleModal = async (userId: string) => {
    setCurrentUserId(userId);
    setRoleModalVisible(true);
    setRoleLoading(true);
    setCheckedRoleIds([]);

    try {
      const rolesRes = (await roleApi.listAll()) as any;
      if (rolesRes.code === 200) {
        setAllRoles(rolesRes.data.filter((role: Role) => role.status === 1));
      }

      const idsRes = (await userApi.getRoleIds(userId)) as any;
      if (idsRes.code === 200) {
        setCheckedRoleIds(idsRes.data);
      }
    } catch (err) {
      message.error('加载角色数据失败，请稍后重试');
    } finally {
      setRoleLoading(false);
    }
  };

  const handleSaveUserRole = async () => {
    try {
      await userApi.assignRoles(currentUserId, checkedRoleIds.map(String));
      message.success('角色分配成功');
      setRoleModalVisible(false);
    } catch (err) {
      message.error('角色分配失败，请稍后重试');
    }
  };

  return {
    canList,
    canEdit,
    canDelete,
    canBatchDelete,
    canAssign,
    canResetPwd,
    canChangeStatus,
    users,
    loading,
    selectedRowKeys,
    setSelectedRowKeys,
    searchParams,
    setSearchParams,
    pagination,
    roleModalVisible,
    setRoleModalVisible,
    allRoles,
    checkedRoleIds,
    setCheckedRoleIds,
    roleLoading,
    loadUsers,
    handleSearch,
    handleReset,
    handleDelete,
    handleBatchDelete,
    handleResetPwd,
    handleStatusChange,
    handleOpenRoleModal,
    handleSaveUserRole,
  };
}
