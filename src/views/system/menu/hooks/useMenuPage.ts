import { useState, useEffect, useRef } from 'react';
import { Form, message, Modal } from 'antd';
import { menuApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import type { Menu, MenuTreeNode } from '../types';

export function useMenuPage() {
  const canList = usePermission(PERMISSIONS.MENU.LIST);
  const canAdd = usePermission(PERMISSIONS.MENU.ADD);
  const canEdit = usePermission(PERMISSIONS.MENU.EDIT);
  const canDelete = usePermission(PERMISSIONS.MENU.DELETE);
  const canChangeStatus = usePermission(PERMISSIONS.MENU.STATUS);

  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusLoadingId, setStatusLoadingId] = useState<string>('');
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [treeData, setTreeData] = useState<MenuTreeNode[]>([]);
  const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('新增菜单');
  const [form] = Form.useForm();
  const [currentMenu, setCurrentMenu] = useState<Menu | null>(null);

  const dataFetchedRef = useRef(false);

  const cleanTreeData = (data: Menu[]): MenuTreeNode[] => {
    return data.map((item) => {
      const node: MenuTreeNode = { ...item };
      if (item.children && item.children.length > 0) {
        node.children = cleanTreeData(item.children);
      } else {
        node.children = undefined;
      }
      return node;
    });
  };

  const loadMenus = async () => {
    setLoading(true);
    try {
      const res: any = await menuApi.getList({ keyword: searchParams.keyword });

      if (res?.code === 200) {
        const list: Menu[] = res.data || [];
        setMenus(list);
        const cleanedData = cleanTreeData(list);
        setTreeData(cleanedData);
        const firstLevelIds = cleanedData.map((item) => item.id);
        setExpandedRowKeys(firstLevelIds);
      } else {
        message.error(res?.message || '获取菜单失败');
      }
    } catch (err: any) {
      console.error('Fetch Error:', err);
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载菜单失败');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadMenus();
  }, [canList]);

  const handleSearch = () => {
    loadMenus();
  };

  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setTimeout(() => {
      loadMenus();
    }, 0);
  };

  const handleAdd = () => {
    setModalTitle('新增菜单');
    setCurrentMenu(null);
    form.resetFields();
    form.setFieldsValue({
      parentId: '0',
      permType: 'M',
      status: true,
      sort: 0,
    });
    setModalVisible(true);
  };

  const handleEdit = (record: Menu) => {
    setModalTitle('编辑菜单');
    setCurrentMenu(record);
    form.setFieldsValue({
      ...record,
      status: record.status === 1,
    });
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '删除后该菜单及其所有子菜单都将被移除，且无法恢复，确定继续吗？',
      okText: '确定删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await menuApi.remove(id);
          message.success('删除成功');
          loadMenus();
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
      await menuApi.updateStatus(id, status);
      message.success('状态更新成功');

      const updateNode = (list: MenuTreeNode[]): MenuTreeNode[] =>
        list.map((node) => {
          if (node.id === id) return { ...node, status };
          if (node.children) return { ...node, children: updateNode(node.children) };
          return node;
        });

      setTreeData((prev) => updateNode(prev));
    } catch (err) {
      message.error('状态修改失败');
    } finally {
      setStatusLoadingId('');
    }
  };

  const handleSaveMenu = async () => {
    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        status: values.status ? 1 : 0,
      };

      if (currentMenu) {
        await menuApi.update(currentMenu.id, submitData);
        message.success('菜单更新成功');
      } else {
        await menuApi.create(submitData);
        message.success('菜单新增成功');
      }
      setModalVisible(false);
      loadMenus();
    } catch (err) {
      message.error(currentMenu ? '更新失败' : '新增失败');
    }
  };

  const flattenMenuOptions = (list: Menu[]): Menu[] => {
    let result: Menu[] = [];
    list.forEach((item) => {
      if (currentMenu && item.id === currentMenu.id) return;
      if (item.permType === 'F') return;
      result.push(item);
      if (item.children) result = result.concat(flattenMenuOptions(item.children));
    });
    return result;
  };

  const menuOptions = flattenMenuOptions(menus);
  const parentSelectOptions = [
    { value: '0', label: '根目录' },
    ...menuOptions.map((item) => ({ value: item.id, label: item.permName })),
  ];
  const permTypeOptions = [
    { value: 'M', label: '目录' },
    { value: 'C', label: '菜单' },
    { value: 'F', label: '按钮' },
  ];

  return {
    canList,
    canAdd,
    canEdit,
    canDelete,
    canChangeStatus,
    treeData,
    loading,
    statusLoadingId,
    searchParams,
    setSearchParams,
    expandedRowKeys,
    setExpandedRowKeys,
    modalVisible,
    setModalVisible,
    modalTitle,
    form,
    parentSelectOptions,
    permTypeOptions,
    handleSearch,
    handleReset,
    handleAdd,
    handleEdit,
    handleDelete,
    handleStatusChange,
    handleSaveMenu,
  };
}
