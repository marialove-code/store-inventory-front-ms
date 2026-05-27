import { useState, useEffect } from 'react';
import { Form, message, Modal } from 'antd';
import type { UploadProps } from 'antd';
import { Upload } from 'antd';
import { goodsBrandApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import type { ProductBrand } from '../types';
import { LOGO_ACCEPT, LOGO_MAX_SIZE } from '../types';

export function useBrandPage() {
  const canList = usePermission(PERMISSIONS.GOODS_BRAND.LIST);
  const canAdd = usePermission(PERMISSIONS.GOODS_BRAND.ADD);
  const canEdit = usePermission(PERMISSIONS.GOODS_BRAND.EDIT);
  const canDelete = usePermission(PERMISSIONS.GOODS_BRAND.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.GOODS_BRAND.BATCH_DELETE);
  const canChangeStatus = usePermission(PERMISSIONS.GOODS_BRAND.STATUS);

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
      const res: any = await goodsBrandApi.getList({
        keyword: searchParams.keyword,
        pageNum,
        pageSize,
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
    if (canList) loadBrands();
  }, [canList]);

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
      const res: any = await goodsBrandApi.uploadLogo(formData);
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
      const submitData = { ...values, status: values.status ? 1 : 0 };
      if (editingBrand) {
        await goodsBrandApi.update(editingBrand.id, submitData);
        message.success('编辑成功');
      } else {
        await goodsBrandApi.create(submitData);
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
          await goodsBrandApi.remove(id);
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
          await goodsBrandApi.batchRemove(selectedRowKeys as string[]);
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
      await goodsBrandApi.updateStatus(id, status);
      message.success('状态更新成功');
      setBrands((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch {
      message.error('状态修改失败');
    } finally {
      setStatusLoadingId('');
    }
  };

  return {
    canList,
    canAdd,
    canEdit,
    canDelete,
    canBatchDelete,
    canChangeStatus,
    brands,
    loading,
    statusLoadingId,
    selectedRowKeys,
    setSelectedRowKeys,
    searchParams,
    setSearchParams,
    pagination,
    modalVisible,
    setModalVisible,
    editingBrand,
    form,
    logoUrl,
    loadBrands,
    handleSearch,
    handleReset,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
    handleBatchDelete,
    handleStatusChange,
    beforeLogoUpload,
    customLogoUpload,
  };
}
