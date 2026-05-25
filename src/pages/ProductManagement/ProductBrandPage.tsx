import React, { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Input,
  message,
  Modal,
  Switch,
  Space,
  Card,
  Typography,
  Form,
  Upload,
  Image,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { UploadProps } from 'antd';
import {
  SearchOutlined,
  ReloadOutlined,
  DeleteOutlined,
  PlusOutlined,
  EditOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { request } from '@/api';
import { usePermission } from '@/hooks';
import { NoPermissionPage } from '@/components/common';
import { PERMISSIONS } from '@/constants';

const { Text } = Typography;

const LOGO_ACCEPT = '.png,.jpg,.jpeg,.webp';
const LOGO_MAX_SIZE = 2 * 1024 * 1024;

/** 商品品牌实体 */
interface ProductBrand {
  id: string;
  brandName: string;
  brandCode?: string;
  logo?: string;
  sort: number;
  status: number;
  remark?: string;
  createTime: string;
}

const ProductBrandPage: React.FC = () => {
  const canList = usePermission(PERMISSIONS.GOODS_BRAND.LIST);
  const canAdd = usePermission(PERMISSIONS.GOODS_BRAND.ADD);
  const canEdit = usePermission(PERMISSIONS.GOODS_BRAND.EDIT);
  const canDelete = usePermission(PERMISSIONS.GOODS_BRAND.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.GOODS_BRAND.BATCH_DELETE);
  const canChangeStatus = usePermission(PERMISSIONS.GOODS_BRAND.STATUS);

  if (!canList) {
    return <NoPermissionPage />;
  }

  const [brands, setBrands] = useState<ProductBrand[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusLoadingId, setStatusLoadingId] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [modalVisible, setModalVisible] = useState(false);
  const [editingBrand, setEditingBrand] = useState<ProductBrand | null>(null);
  const [form] = Form.useForm();
  const [logoUrl, setLogoUrl] = useState('');

  const loadBrands = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res: any = await request.get('/goods/brand/list', {
        params: {
          keyword: searchParams.keyword,
          pageNum,
          pageSize,
        },
      });

      if (res?.code === 200) {
        const pageData = res.data;
        setBrands(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取品牌列表失败');
      }
    } catch (err: any) {
      console.error(err);
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载品牌列表失败');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBrands();
  }, []);

  const handleSearch = () => loadBrands(1, pagination.pageSize);

  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setSelectedRowKeys([]);
    loadBrands(1, pagination.pageSize);
  };

  const handleAdd = () => {
    setEditingBrand(null);
    form.resetFields();
    form.setFieldsValue({ status: true, sort: 0 });
    setLogoUrl('');
    setModalVisible(true);
  };

  const handleEdit = (record: ProductBrand) => {
    setEditingBrand(record);
    form.setFieldsValue({
      brandName: record.brandName,
      brandCode: record.brandCode,
      sort: record.sort,
      remark: record.remark,
      status: record.status === 1,
      logo: record.logo,
    });
    setLogoUrl(record.logo || '');
    setModalVisible(true);
  };

  const beforeLogoUpload: UploadProps['beforeUpload'] = (file) => {
    const allowed = LOGO_ACCEPT.split(',').some((ext) =>
      file.name.toLowerCase().endsWith(ext.trim())
    );
    if (!allowed) {
      message.error(`仅支持 ${LOGO_ACCEPT}`);
      return Upload.LIST_IGNORE;
    }
    if (file.size > LOGO_MAX_SIZE) {
      message.error('Logo 不能超过 2MB');
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  const customLogoUpload: UploadProps['customRequest'] = async ({ file, onSuccess, onError }) => {
    const formData = new FormData();
    formData.append('file', file as File);
    try {
      const res: any = await request.post('/goods/brand/uploadLogo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const path = res.data || res;
      onSuccess?.(path);
      form.setFieldValue('logo', path);
      setLogoUrl(path);
      message.success('Logo 上传成功');
    } catch (err) {
      onError?.(err as Error);
      message.error('Logo 上传失败');
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        status: values.status ? 1 : 0,
      };

      if (editingBrand) {
        await request.put(`/goods/brand/${editingBrand.id}`, submitData);
        message.success('编辑成功');
      } else {
        await request.post('/goods/brand', submitData);
        message.success('新增成功');
      }
      setModalVisible(false);
      loadBrands(pagination.current, pagination.pageSize);
    } catch {
      message.error(editingBrand ? '编辑失败' : '新增失败');
    }
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该品牌吗？',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete(`/goods/brand/${id}`);
          message.success('删除成功');
          loadBrands(pagination.current, pagination.pageSize);
        } catch {
          message.error('删除失败');
        }
      },
    });
  };

  const handleBatchDelete = () => {
    Modal.confirm({
      title: '批量删除',
      content: `确认删除选中的 ${selectedRowKeys.length} 个品牌吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete('/goods/brand/batch', { data: selectedRowKeys });
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadBrands(1, pagination.pageSize);
        } catch {
          message.error('批量删除失败');
        }
      },
    });
  };

  const handleStatusChange = async (id: string, status: number) => {
    try {
      setStatusLoadingId(id);
      await request.put(`/goods/brand/${id}/status`, null, { params: { status } });
      message.success('状态更新成功');
      setBrands((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch {
      message.error('状态修改失败');
    } finally {
      setStatusLoadingId('');
    }
  };

  const columns: ColumnsType<ProductBrand> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: 'Logo',
      dataIndex: 'logo',
      key: 'logo',
      width: 80,
      render: (url: string) =>
        url ? (
          <Image src={url} alt="logo" width={40} height={40} style={{ objectFit: 'contain' }} />
        ) : (
          '-'
        ),
    },
    { title: '品牌名称', dataIndex: 'brandName', key: 'brandName' },
    { title: '品牌编码', dataIndex: 'brandCode', key: 'brandCode', render: (v) => v || '-' },
    { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st, record) =>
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
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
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
          placeholder="品牌名称/编码（模糊搜索）"
          allowClear
          value={searchParams.keyword}
          onChange={(e) => setSearchParams({ keyword: e.target.value })}
          onPressEnter={handleSearch}
          style={{ width: 280 }}
        />
        <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
          搜索
        </Button>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>
          重置
        </Button>
        {canAdd && (
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增品牌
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
        {selectedRowKeys.length > 0 && <Text type="secondary">已选 {selectedRowKeys.length} 项</Text>}
      </div>

      <Table<ProductBrand>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={brands}
        scroll={{ x: 1000 }}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
          onChange: (page, pageSize) => loadBrands(page, pageSize),
        }}
      />

      <Modal
        title={editingBrand ? '编辑品牌' : '新增品牌'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        maskClosable={false}
        width={520}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="logo" label="品牌 Logo" hidden>
            <Input />
          </Form.Item>
          <Form.Item label="品牌 Logo">
            <Upload
              accept={LOGO_ACCEPT}
              showUploadList={false}
              beforeUpload={beforeLogoUpload}
              customRequest={customLogoUpload}
            >
              <div
                style={{
                  width: 100,
                  height: 100,
                  border: '1px dashed #d9d9d9',
                  borderRadius: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
              >
                {logoUrl ? (
                  <img src={logoUrl} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                ) : (
                  <>
                    <UploadOutlined style={{ fontSize: 24, color: '#999' }} />
                    <span style={{ marginTop: 8, color: '#999', fontSize: 12 }}>上传 Logo</span>
                  </>
                )}
              </div>
            </Upload>
          </Form.Item>
          <Form.Item
            name="brandName"
            label="品牌名称"
            rules={[{ required: true, message: '请输入品牌名称' }]}
          >
            <Input placeholder="请输入品牌名称" />
          </Form.Item>
          <Form.Item name="brandCode" label="品牌编码">
            <Input placeholder="请输入品牌编码" disabled={!!editingBrand} />
          </Form.Item>
          <Form.Item name="sort" label="排序" rules={[{ required: true, message: '请输入排序' }]}>
            <Input type="number" placeholder="数字越小越靠前" />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>
          <Form.Item name="remark" label="备注">
            <Input.TextArea rows={3} placeholder="请输入备注" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default ProductBrandPage;
