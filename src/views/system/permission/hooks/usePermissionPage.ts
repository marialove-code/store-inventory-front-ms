import { useState, useEffect } from 'react';
import { Form, message, Modal } from 'antd';
import { permissionApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import type { Permission, PermissionTreeNode } from '../types';

export function usePermissionPage() {
  const canList = usePermission(PERMISSIONS.PERMISSION.LIST);
  const canAdd = usePermission(PERMISSIONS.PERMISSION.ADD);
  const canEdit = usePermission(PERMISSIONS.PERMISSION.EDIT);
  const canDelete = usePermission(PERMISSIONS.PERMISSION.DELETE);
  const canChangeStatus = usePermission(PERMISSIONS.PERMISSION.STATUS);

  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusLoadingId, setStatusLoadingId] = useState('');
  const [searchParams, setSearchParams] = useState({
    keyword: '',
    permType: undefined as string | undefined,
    status: undefined as number | undefined,
  });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [editingPerm, setEditingPerm] = useState<Permission | null>(null);
  const [form] = Form.useForm();
  const [permTreeData, setPermTreeData] = useState<PermissionTreeNode[]>([]);
  const [treeLoading, setTreeLoading] = useState(false);

  const loadPermissions = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res = (await permissionApi.getList({
        keyword: searchParams.keyword,
        permType: searchParams.permType,
        status: searchParams.status,
        pageNum,
        pageSize,
      })) as any;
      if (res?.code === 200) {
        const pageData = res.data;
        setPermissions(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取权限列表失败');
      }
    } catch (err: any) {
      console.error(err);
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载权限列表失败');
      }
    } finally {
      setLoading(false);
    }
  };

  const loadPermTree = async () => {
    setTreeLoading(true);
    try {
      const res = (await permissionApi.getTree()) as any;
      if (res?.code === 200) {
        const convertTree = (nodes: any[]): PermissionTreeNode[] => {
          return nodes.map((node) => ({
            key: node.id,
            title: node.permName,
            value: node.id,
            children:
              node.children && node.children.length > 0 ? convertTree(node.children) : undefined,
          }));
        };
        setPermTreeData(convertTree(res.data));
      }
    } catch (err) {
      message.error('加载上级权限树失败');
    } finally {
      setTreeLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    loadPermissions();
    loadPermTree();
  }, [canList]);

  const handleSearch = () => {
    loadPermissions(1, pagination.pageSize);
  };

  const handleReset = () => {
    setSearchParams({ keyword: '', permType: undefined, status: undefined });
    loadPermissions(1, 10);
  };

  const handleAdd = () => {
    setEditingPerm(null);
    form.resetFields();
    form.setFieldsValue({ status: true, permType: 'C', sort: 0 });
    setModalVisible(true);
  };

  const handleEdit = (record: Permission) => {
    setEditingPerm(record);
    form.setFieldsValue({
      parentId: record.parentId,
      permName: record.permName,
      permType: record.permType,
      path: record.path,
      component: record.component,
      permCode: record.permCode,
      icon: record.icon,
      sort: record.sort,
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

      if (editingPerm) {
        await permissionApi.update(editingPerm.id, submitData);
        message.success('编辑成功');
      } else {
        await permissionApi.create(submitData);
        message.success('新增成功');
      }

      setModalVisible(false);
      loadPermissions(pagination.current, pagination.pageSize);
      loadPermTree();
    } catch (err) {
      message.error(editingPerm ? '编辑失败' : '新增失败');
    }
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该权限吗？删除后其子权限也将失效！',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await permissionApi.remove(id);
          message.success('删除成功');
          loadPermissions(pagination.current, pagination.pageSize);
          loadPermTree();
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

  const handleStatusChange = async (id: string, status: number) => {
    try {
      setStatusLoadingId(id);
      await permissionApi.updateStatus(id, status);
      message.success('状态更新成功');
      setPermissions((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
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

  return {
    canList,
    canAdd,
    canEdit,
    canDelete,
    canChangeStatus,
    permissions,
    loading,
    statusLoadingId,
    searchParams,
    setSearchParams,
    pagination,
    modalVisible,
    setModalVisible,
    editingPerm,
    form,
    permTreeData,
    treeLoading,
    loadPermissions,
    handleSearch,
    handleReset,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
    handleStatusChange,
  };
}
