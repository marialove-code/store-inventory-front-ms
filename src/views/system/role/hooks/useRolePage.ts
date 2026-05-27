import { useState, useEffect } from 'react';
import { Form, message, Modal } from 'antd';
import { roleApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import useAuthStore from '@/store';
import type { Role, PermissionTreeNode } from '../types';

export function useRolePage() {
  const canList = usePermission(PERMISSIONS.ROLE.LIST);
  const canAdd = usePermission(PERMISSIONS.ROLE.ADD);
  const canEdit = usePermission(PERMISSIONS.ROLE.EDIT);
  const canDelete = usePermission(PERMISSIONS.ROLE.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.ROLE.BATCH_DELETE);
  const canChangeStatus = usePermission(PERMISSIONS.ROLE.STATUS);
  const canAssignPerm = usePermission(PERMISSIONS.ROLE.ASSIGN);

  const { currentUser } = useAuthStore();
  console.log('【角色页日志】当前登录用户信息：', currentUser);
  console.log('【角色页日志】用户角色：', currentUser?.roles);
  console.log('【角色页日志】是否包含 SUPER_ADMIN：', currentUser?.roles?.includes('SUPER_ADMIN'));

  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusLoadingId, setStatusLoadingId] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const [submitPermIds, setSubmitPermIds] = useState<React.Key[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [form] = Form.useForm();

  const [permModalVisible, setPermModalVisible] = useState(false);
  const [currentRoleId, setCurrentRoleId] = useState('');
  const [permissionTree, setPermissionTree] = useState<PermissionTreeNode[]>([]);
  const [checkedPermIds, setCheckedPermIds] = useState<React.Key[]>([]);
  const [permLoading, setPermLoading] = useState(false);
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);

  const getAllNodeKeys = (nodes: PermissionTreeNode[]): React.Key[] => {
    let keys: React.Key[] = [];
    nodes.forEach((node) => {
      keys.push(node.key);
      if (node.children && node.children.length > 0) {
        keys = keys.concat(getAllNodeKeys(node.children));
      }
    });
    return keys;
  };

  const getFirstTwoLevelKeys = (nodes: PermissionTreeNode[]): React.Key[] => {
    let keys: React.Key[] = [];
    nodes.forEach((node) => {
      keys.push(node.key);
      if (node.children && node.children.length > 0) {
        node.children.forEach((child) => {
          keys.push(child.key);
        });
      }
    });
    return keys;
  };

  const filterCheckedKeys = (tree: PermissionTreeNode[], ids: React.Key[]): React.Key[] => {
    const result: React.Key[] = [];
    const loop = (nodes: PermissionTreeNode[]) => {
      nodes.forEach((node) => {
        if (!node.children || node.children.length === 0) {
          if (ids.includes(node.key)) {
            result.push(node.key);
          }
          return;
        }
        const childKeys = getAllNodeKeys(node.children);
        const allChecked = childKeys.every((key) => ids.includes(key));
        if (allChecked && ids.includes(node.key)) {
          result.push(node.key);
        }
        loop(node.children);
      });
    };
    loop(tree);
    return [...new Set(result)];
  };

  const loadRoles = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res = (await roleApi.getList({
        keyword: searchParams.keyword,
        pageNum,
        pageSize,
      })) as any;

      if (res?.code === 200) {
        const pageData = res.data;
        setRoles(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取角色列表失败');
      }
    } catch (err: any) {
      console.error(err);
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载角色列表失败');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    loadRoles();
  }, [canList]);

  const handleSearch = () => {
    loadRoles(1, pagination.pageSize);
  };

  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setSelectedRowKeys([]);
    loadRoles(1, pagination.pageSize);
  };

  const handleAdd = () => {
    setEditingRole(null);
    form.resetFields();
    form.setFieldsValue({ status: true });
    setModalVisible(true);
  };

  const handleEdit = (record: Role) => {
    setEditingRole(record);
    form.setFieldsValue({
      roleName: record.roleName,
      roleCode: record.roleCode,
      remark: record.remark,
      status: record.status === 1,
    });
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        status: values.status ? 1 : 0,
      };

      if (editingRole) {
        await roleApi.update(editingRole.id, submitData);
        message.success('编辑成功');
      } else {
        await roleApi.create(submitData);
        message.success('新增成功');
      }

      setModalVisible(false);
      loadRoles(pagination.current, pagination.pageSize);
    } catch (err) {
      message.error(editingRole ? '编辑失败' : '新增失败');
    }
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该角色吗？',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await roleApi.remove(id);
          message.success('删除成功');
          loadRoles(pagination.current, pagination.pageSize);
        } catch (err: any) {
          if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
            message.error('无权限访问');
          } else {
            message.error('删除失败');
          }
        }
      },
    });
  };

  const handleBatchDelete = () => {
    Modal.confirm({
      title: '批量删除',
      content: `确认删除选中的 ${selectedRowKeys.length} 个角色吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await roleApi.batchRemove(selectedRowKeys as string[]);
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadRoles(1, pagination.pageSize);
        } catch (err: any) {
          if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
            message.error('无权限访问');
          } else {
            message.error('批量删除失败');
          }
        }
      },
    });
  };

  const handleStatusChange = async (id: string, status: number) => {
    try {
      setStatusLoadingId(id);
      await roleApi.updateStatus(id, status);
      message.success('状态更新成功');
      setRoles((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch (err: any) {
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('状态修改失败');
      }
    } finally {
      setStatusLoadingId('');
    }
  };

  const handleOpenPermModal = async (roleId: string) => {
    setCurrentRoleId(roleId);
    setPermModalVisible(true);
    setPermLoading(true);
    setCheckedPermIds([]);
    setExpandedKeys([]);

    try {
      let treeData: PermissionTreeNode[] = [];
      const treeRes = (await roleApi.getPermissionTree()) as any;

      if (treeRes.code === 200) {
        const convertTree = (nodes: any[]): PermissionTreeNode[] => {
          return nodes.map((node) => ({
            key: node.id,
            title: node.permName,
            children: node.children && node.children.length > 0 ? convertTree(node.children) : [],
          }));
        };

        treeData = convertTree(treeRes.data);
        setPermissionTree(treeData);
        setExpandedKeys(getFirstTwoLevelKeys(treeData));
      }

      const idsRes = (await roleApi.getPermissionIds(roleId)) as any;

      if (idsRes.code === 200) {
        const checkedKeys = filterCheckedKeys(treeData, idsRes.data);
        setCheckedPermIds(checkedKeys);
        setSubmitPermIds(idsRes.data);
      }
    } catch (err) {
      message.error('加载权限数据失败');
    } finally {
      setPermLoading(false);
    }
  };

  const handleClosePermModal = () => {
    setPermModalVisible(false);
    setCurrentRoleId('');
    setCheckedPermIds([]);
    setSubmitPermIds([]);
    setPermissionTree([]);
    setExpandedKeys([]);
  };

  const handleSavePerm = async () => {
    try {
      const uniquePermIds = [...new Set(submitPermIds.map(String))];
      await roleApi.assignPermissions(currentRoleId, uniquePermIds);
      message.success('权限分配成功');
      handleClosePermModal();
    } catch (err) {
      message.error('权限分配失败');
    }
  };

  const isLoginSuperAdmin = currentUser?.roles?.includes('SUPER_ADMIN') ?? false;

  const isRowDisabled = (roleCode: string) =>
    !isLoginSuperAdmin && roleCode === 'SUPER_ADMIN';

  const isBatchDeleteDisabled =
    selectedRowKeys.length === 0 ||
    roles.some(
      (r) =>
        selectedRowKeys.includes(r.id) &&
        !currentUser?.roles?.includes('SUPER_ADMIN') &&
        r.roleCode === 'SUPER_ADMIN'
    );

  return {
    canList,
    canAdd,
    canEdit,
    canDelete,
    canBatchDelete,
    canChangeStatus,
    canAssignPerm,
    currentUser,
    roles,
    loading,
    statusLoadingId,
    selectedRowKeys,
    setSelectedRowKeys,
    searchParams,
    setSearchParams,
    pagination,
    modalVisible,
    setModalVisible,
    editingRole,
    form,
    permModalVisible,
    permissionTree,
    checkedPermIds,
    permLoading,
    expandedKeys,
    setExpandedKeys,
    setCheckedPermIds,
    setSubmitPermIds,
    isLoginSuperAdmin,
    isRowDisabled,
    isBatchDeleteDisabled,
    loadRoles,
    handleSearch,
    handleReset,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
    handleBatchDelete,
    handleStatusChange,
    handleOpenPermModal,
    handleClosePermModal,
    handleSavePerm,
  };
}
