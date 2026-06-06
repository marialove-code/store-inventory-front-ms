import { useState, useEffect, useRef } from 'react';
import { Form, message, Modal } from 'antd';
import { goodsCategoryApi, notifyApiError, getApiSuccessMessage } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import type { CategoryTreeNode, ProductCategory } from '../types';
import {
  cleanTreeData,
  flattenForParentSelect,
  findCategoryNode,
  countDescendants,
  findDisabledAncestor,
} from '../utils';

export function useCategoryPage() {
  const canList = usePermission(PERMISSIONS.GOODS_CATEGORY.LIST);
  const canAdd = usePermission(PERMISSIONS.GOODS_CATEGORY.ADD);
  const canEdit = usePermission(PERMISSIONS.GOODS_CATEGORY.EDIT);
  const canDelete = usePermission(PERMISSIONS.GOODS_CATEGORY.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.GOODS_CATEGORY.BATCH_DELETE);
  const canChangeStatus = usePermission(PERMISSIONS.GOODS_CATEGORY.STATUS);
  const canBatchStatus = usePermission(PERMISSIONS.GOODS_CATEGORY.BATCH_STATUS);

  const [treeData, setTreeData] = useState<CategoryTreeNode[]>([]);
  const [flatList, setFlatList] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusLoadingId, setStatusLoadingId] = useState('');
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('新增分类');
  const [editingCategory, setEditingCategory] = useState<ProductCategory | null>(null);
  const [form] = Form.useForm();
  const dataFetchedRef = useRef(false);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res: any = await goodsCategoryApi.getTree({ keyword: searchParams.keyword });
      const list: ProductCategory[] = res.data || [];
      setFlatList(list);
      const cleaned = cleanTreeData(list);
      setTreeData(cleaned);
      setExpandedRowKeys(cleaned.map((item) => item.id));
    } catch (err: unknown) {
      console.error(err);
      notifyApiError(err, '加载商品分类失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadCategories();
  }, [canList]);

  const parentOptions = [
    { value: '0', label: '顶级分类' },
    ...flattenForParentSelect(flatList, editingCategory?.id).map((item) => ({
      value: item.id,
      label: item.categoryName,
    })),
  ];

  const handleSearch = () => loadCategories();

  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setSelectedRowKeys([]);
    setTimeout(() => loadCategories(), 0);
  };

  const handleAdd = (parentId = '0') => {
    setModalTitle('新增分类');
    setEditingCategory(null);
    form.resetFields();
    form.setFieldsValue({ parentId, status: true, sort: 0 });
    setModalVisible(true);
  };

  const handleEdit = (record: ProductCategory) => {
    setModalTitle('编辑分类');
    setEditingCategory(record);
    form.setFieldsValue({
      parentId: record.parentId || '0',
      categoryName: record.categoryName,
      sort: record.sort,
      remark: record.remark,
      status: record.status === 1,
    });
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const submitData = { ...values, status: values.status ? 1 : 0 };
      if (editingCategory) {
        await goodsCategoryApi.update(editingCategory.id, submitData);
        message.success('编辑成功');
      } else {
        await goodsCategoryApi.create(submitData);
        message.success('新增成功');
      }
      setModalVisible(false);
      loadCategories();
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      notifyApiError(err, editingCategory ? '编辑失败' : '新增失败');
    }
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '删除后该分类及其子分类将无法恢复，确定继续吗？',
      okText: '确定删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await goodsCategoryApi.remove(id);
          message.success('删除成功');
          loadCategories();
        } catch (err: unknown) {
          notifyApiError(err, '删除失败');
        }
      },
    });
  };

  const handleBatchDelete = () => {
    Modal.confirm({
      title: '批量删除',
      content: `确定删除选中的 ${selectedRowKeys.length} 个分类吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await goodsCategoryApi.batchRemove(selectedRowKeys as string[]);
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadCategories();
        } catch (err: unknown) {
          notifyApiError(err, '批量删除失败');
        }
      },
    });
  };

  const handleBatchStatus = (status: number) => {
    const label = status === 1 ? '启用' : '禁用';
    const cascadeHint =
      status === 0
        ? '若选中项包含父级分类，其下子分类将一并禁用。'
        : '仅更新选中项；若上级仍为禁用，子级在业务上仍不可选。';
    Modal.confirm({
      title: `批量${label}`,
      content: `确定将选中的 ${selectedRowKeys.length} 个分类设为${label}吗？${cascadeHint}`,
      onOk: async () => {
        try {
          const res = await goodsCategoryApi.batchUpdateStatus(
            selectedRowKeys as string[],
            status
          );
          message.success(getApiSuccessMessage(res, `批量${label}成功`));
          setSelectedRowKeys([]);
          await loadCategories();
        } catch (err: unknown) {
          notifyApiError(err, `批量${label}失败`);
        }
      },
    });
  };

  const applyStatusChange = async (id: string, status: number) => {
    try {
      setStatusLoadingId(id);
      const res = await goodsCategoryApi.updateStatus(id, status);
      message.success(getApiSuccessMessage(res, status === 1 ? '启用成功' : '禁用成功'));
      await loadCategories();
    } catch (err: unknown) {
      notifyApiError(err, '状态修改失败');
    } finally {
      setStatusLoadingId('');
    }
  };

  const handleStatusChange = (id: string, status: number) => {
    if (status === 1) {
      const disabledAncestor = findDisabledAncestor(flatList, id);
      if (disabledAncestor) {
        message.warning(`请先启用上级分类「${disabledAncestor.categoryName}」`);
        return;
      }
      void applyStatusChange(id, status);
      return;
    }

    const node = findCategoryNode(flatList, id);
    const childCount = countDescendants(node);
    if (childCount > 0) {
      Modal.confirm({
        title: '确认禁用',
        content: `禁用「${node?.categoryName ?? '该分类'}」后，其下 ${childCount} 个子分类将一并禁用，确定继续吗？`,
        okText: '确定禁用',
        okType: 'danger',
        cancelText: '取消',
        onOk: () => applyStatusChange(id, status),
      });
      return;
    }

    void applyStatusChange(id, status);
  };

  return {
    canList,
    canAdd,
    canEdit,
    canDelete,
    canBatchDelete,
    canChangeStatus,
    canBatchStatus,
    treeData,
    loading,
    statusLoadingId,
    searchParams,
    setSearchParams,
    expandedRowKeys,
    setExpandedRowKeys,
    selectedRowKeys,
    setSelectedRowKeys,
    modalVisible,
    setModalVisible,
    modalTitle,
    editingCategory,
    form,
    parentOptions,
    handleSearch,
    handleReset,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
    handleBatchDelete,
    handleBatchStatus,
    handleStatusChange,
  };
}
