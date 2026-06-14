import { useCallback, useEffect, useState } from 'react';
import { Form, Modal, message } from 'antd';
import { notifyApiError, shopProductApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { normalizeShopProduct, parseShopPageData } from '../../shared/normalize';
import type { KeeperProduct } from '../../shared/types';

export function useProductPage() {
  const canList = usePermission(PERMISSIONS.SHOP_PRODUCT.LIST);

  const [products, setProducts] = useState<KeeperProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [totalCostAmount, setTotalCostAmount] = useState(0);
  const [totalSaleAmount, setTotalSaleAmount] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingProduct, setEditingProduct] = useState<KeeperProduct | null>(null);
  const [form] = Form.useForm();

  const loadStats = useCallback(async () => {
    try {
      const res = await shopProductApi.getStats();
      if (res?.code === 200 && res.data) {
        setTotalCostAmount(Number(res.data.totalCostAmount) || 0);
        setTotalSaleAmount(Number(res.data.totalSaleAmount) || 0);
      }
    } catch {
      /* 汇总失败不阻断列表 */
    }
  }, []);

  const loadList = useCallback(
    async (pageNum = pagination.current, pageSize = pagination.pageSize, kw = appliedKeyword) => {
      setLoading(true);
      try {
        const res = await shopProductApi.getList({
          pageNum,
          pageSize,
          keyword: kw.trim() || undefined,
        });
        const page = parseShopPageData(res.data);
        setProducts(page.records.map(normalizeShopProduct));
        setPagination({
          current: page.current,
          pageSize: page.pageSize,
          total: page.total,
        });
      } catch (err: unknown) {
        notifyApiError(err, '加载商品列表失败');
      } finally {
        setLoading(false);
      }
    },
    [appliedKeyword, pagination.current, pagination.pageSize]
  );

  useEffect(() => {
    if (canList) {
      void loadStats();
      void loadList(1, pagination.pageSize, appliedKeyword);
    }
  }, [canList]);

  const handleSearch = () => {
    setAppliedKeyword(keyword);
    void loadList(1, pagination.pageSize, keyword);
  };

  const handleReset = () => {
    setKeyword('');
    setAppliedKeyword('');
    void loadList(1, pagination.pageSize, '');
  };

  const handleAdd = () => {
    setModalMode('add');
    setEditingProduct(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: KeeperProduct) => {
    setModalMode('edit');
    setEditingProduct(record);
    form.setFieldsValue({
      productName: record.productName,
      stock: record.stock,
      costPrice: record.costPrice,
      salePrice: record.salePrice,
      factory: record.factory,
      factoryContact: record.factoryContact,
      remark: record.remark,
    });
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setSaveLoading(true);
      if (modalMode === 'edit' && editingProduct) {
        await shopProductApi.update(editingProduct.id, {
          productName: values.productName,
          stock: values.stock,
          salePrice: values.salePrice,
          costPrice: values.costPrice ?? 0,
          factory: values.factory,
          factoryContact: values.factoryContact,
          remark: values.remark,
        });
        message.success('修改成功');
        setModalVisible(false);
        void loadStats();
        void loadList(pagination.current, pagination.pageSize, appliedKeyword);
      } else {
        await shopProductApi.create({
          productName: values.productName,
          costPrice: values.costPrice ?? 0,
          salePrice: values.salePrice,
          stock: values.stock,
          factory: values.factory,
          factoryContact: values.factoryContact,
          remark: values.remark,
        });
        message.success('新增商品成功');
        setModalVisible(false);
        void loadStats();
        void loadList(1, pagination.pageSize, appliedKeyword);
      }
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      notifyApiError(err, modalMode === 'edit' ? '保存失败' : '新增失败');
    } finally {
      setSaveLoading(false);
    }
  };

  const handlePageChange = (current: number, pageSize: number) => {
    void loadList(current, pageSize, appliedKeyword);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该商品吗？删除后不可恢复。',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await shopProductApi.remove(id);
          message.success('删除成功');
          void loadStats();
          void loadList(pagination.current, pagination.pageSize, appliedKeyword);
        } catch (err: unknown) {
          notifyApiError(err, '删除失败');
        }
      },
    });
  };

  return {
    canList,
    loading,
    saveLoading,
    totalCostAmount,
    totalSaleAmount,
    keyword,
    setKeyword,
    products,
    pagination,
    modalVisible,
    setModalVisible,
    modalMode,
    editingProduct,
    form,
    handleSearch,
    handleReset,
    handleAdd,
    handleEdit,
    handleSave,
    handlePageChange,
    handleDelete,
  };
}
