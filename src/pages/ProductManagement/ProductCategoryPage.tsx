import React, { useState, useEffect, useRef } from 'react';
import {
  Table,
  Button,
  Input,
  message,
  Modal,
  Switch,
  Space,
  Card,
  Form,
  InputNumber,
  Select,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckOutlined,
  StopOutlined,
} from '@ant-design/icons';
import { request } from '@/api';
import { usePermission } from '@/hooks';
import { NoPermissionPage } from '@/components/common';
import { PERMISSIONS } from '@/constants';

const { Text } = Typography;

/** 商品分类实体 */
interface ProductCategory {
  id: string;
  parentId: string;
  categoryName: string;
  sort: number;
  status: number;
  remark?: string;
  createTime?: string;
  children?: ProductCategory[];
}

type CategoryTreeNode = ProductCategory;

const ProductCategoryPage: React.FC = () => {
  const canList = usePermission(PERMISSIONS.GOODS_CATEGORY.LIST);
  const canAdd = usePermission(PERMISSIONS.GOODS_CATEGORY.ADD);
  const canEdit = usePermission(PERMISSIONS.GOODS_CATEGORY.EDIT);
  const canDelete = usePermission(PERMISSIONS.GOODS_CATEGORY.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.GOODS_CATEGORY.BATCH_DELETE);
  const canChangeStatus = usePermission(PERMISSIONS.GOODS_CATEGORY.STATUS);
  const canBatchStatus = usePermission(PERMISSIONS.GOODS_CATEGORY.BATCH_STATUS);

  if (!canList) {
    return <NoPermissionPage />;
  }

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

  const cleanTreeData = (data: ProductCategory[]): CategoryTreeNode[] => {
    return data.map((item) => {
      const node: CategoryTreeNode = { ...item };
      if (item.children && item.children.length > 0) {
        node.children = cleanTreeData(item.children);
      } else {
        node.children = undefined;
      }
      return node;
    });
  };

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res: any = await request.get('/goods/category/tree', {
        params: { keyword: searchParams.keyword },
      });

      if (res?.code === 200) {
        const list: ProductCategory[] = res.data || [];
        setFlatList(list);
        const cleaned = cleanTreeData(list);
        setTreeData(cleaned);
        setExpandedRowKeys(cleaned.map((item) => item.id));
      } else {
        message.error(res?.message || '获取分类失败');
      }
    } catch (err: any) {
      console.error(err);
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载商品分类失败');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadCategories();
  }, []);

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
      const submitData = {
        ...values,
        status: values.status ? 1 : 0,
      };

      if (editingCategory) {
        await request.put(`/goods/category/${editingCategory.id}`, submitData);
        message.success('编辑成功');
      } else {
        await request.post('/goods/category', submitData);
        message.success('新增成功');
      }
      setModalVisible(false);
      loadCategories();
    } catch {
      message.error(editingCategory ? '编辑失败' : '新增失败');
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
          await request.delete(`/goods/category/${id}`);
          message.success('删除成功');
          loadCategories();
        } catch {
          message.error('删除失败');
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
          await request.delete('/goods/category/batch', { data: selectedRowKeys });
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadCategories();
        } catch {
          message.error('批量删除失败');
        }
      },
    });
  };

  const handleBatchStatus = (status: number) => {
    const label = status === 1 ? '启用' : '禁用';
    Modal.confirm({
      title: `批量${label}`,
      content: `确定将选中的 ${selectedRowKeys.length} 个分类设为${label}吗？`,
      onOk: async () => {
        try {
          await request.put('/goods/category/batch/status', { ids: selectedRowKeys, status });
          message.success(`批量${label}成功`);
          setSelectedRowKeys([]);
          loadCategories();
        } catch {
          message.error(`批量${label}失败`);
        }
      },
    });
  };

  const updateTreeStatus = (list: CategoryTreeNode[], id: string, status: number): CategoryTreeNode[] =>
    list.map((node) => {
      if (node.id === id) return { ...node, status };
      if (node.children) return { ...node, children: updateTreeStatus(node.children, id, status) };
      return node;
    });

  const handleStatusChange = async (id: string, status: number) => {
    try {
      setStatusLoadingId(id);
      await request.put(`/goods/category/${id}/status`, null, { params: { status } });
      message.success('状态更新成功');
      setTreeData((prev) => updateTreeStatus(prev, id, status));
    } catch {
      message.error('状态修改失败');
    } finally {
      setStatusLoadingId('');
    }
  };

  const flattenForParentSelect = (list: ProductCategory[], excludeId?: string): ProductCategory[] => {
    let result: ProductCategory[] = [];
    list.forEach((item) => {
      if (excludeId && item.id === excludeId) return;
      result.push(item);
      if (item.children?.length) {
        result = result.concat(flattenForParentSelect(item.children, excludeId));
      }
    });
    return result;
  };

  const parentOptions = [
    { value: '0', label: '顶级分类' },
    ...flattenForParentSelect(flatList, editingCategory?.id).map((item) => ({
      value: item.id,
      label: item.categoryName,
    })),
  ];

  const columns: ColumnsType<CategoryTreeNode> = [
    { title: '分类名称', dataIndex: 'categoryName', key: 'categoryName', width: 220 },
    { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st: number, record: ProductCategory) =>
        canChangeStatus ? (
          <Switch
            checked={st === 1}
            loading={statusLoadingId === record.id}
            checkedChildren="启用"
            unCheckedChildren="禁用"
            onChange={(val) => handleStatusChange(record.id, val ? 1 : 0)}
          />
        ) : (
          <span>{st === 1 ? '启用' : '禁用'}</span>
        ),
    },
    {
      title: '备注',
      dataIndex: 'remark',
      key: 'remark',
      ellipsis: true,
      render: (v: string) => v || '-',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180,
      render: (t: string) => t || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 240,
      fixed: 'right',
      render: (_: unknown, record: ProductCategory) => (
        <Space size="small">
          {canAdd && (
            <Button type="link" size="small" onClick={() => handleAdd(record.id)}>
              新增子级
            </Button>
          )}
          {canEdit && (
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
              编辑
            </Button>
          )}
          {canDelete && (
            <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>
              删除
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <Card bordered={false} style={{ minHeight: '100%' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <Input
          placeholder="分类名称"
          allowClear
          value={searchParams.keyword}
          onChange={(e) => setSearchParams({ keyword: e.target.value })}
          onPressEnter={handleSearch}
          style={{ width: 240 }}
        />
        <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
          搜索
        </Button>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>
          重置
        </Button>
        {canAdd && (
          <Button type="primary" icon={<PlusOutlined />} onClick={() => handleAdd('0')}>
            新增分类
          </Button>
        )}
        {canBatchDelete && (
          <Button
            type="primary"
            danger
            icon={<DeleteOutlined />}
            disabled={selectedRowKeys.length === 0}
            onClick={handleBatchDelete}
          >
            批量删除
          </Button>
        )}
        {canBatchStatus && (
          <>
            <Button
              icon={<CheckOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={() => handleBatchStatus(1)}
            >
              批量启用
            </Button>
            <Button
              icon={<StopOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={() => handleBatchStatus(0)}
            >
              批量禁用
            </Button>
          </>
        )}
        {selectedRowKeys.length > 0 && <Text type="secondary">已选 {selectedRowKeys.length} 项</Text>}
      </div>

      <Table<CategoryTreeNode>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={treeData}
        pagination={false}
        scroll={{ x: 1100 }}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
        expandable={{
          expandedRowKeys,
          onExpandedRowsChange: (keys) => setExpandedRowKeys(keys as string[]),
        }}
      />

      <Modal
        title={modalTitle}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        maskClosable={false}
        width={520}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="parentId" label="上级分类" rules={[{ required: true, message: '请选择上级分类' }]}>
            <Select placeholder="请选择上级分类" options={parentOptions} disabled={!!editingCategory} />
          </Form.Item>
          <Form.Item
            name="categoryName"
            label="分类名称"
            rules={[{ required: true, message: '请输入分类名称' }]}
          >
            <Input placeholder="请输入分类名称" />
          </Form.Item>
          <Form.Item name="sort" label="排序" rules={[{ required: true, message: '请填写排序号' }]}>
            <InputNumber style={{ width: '100%' }} min={0} placeholder="值越小越靠前" />
          </Form.Item>
          <Form.Item name="remark" label="备注">
            <Input.TextArea rows={3} placeholder="请输入备注" />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default ProductCategoryPage;
