import { useState, useEffect } from 'react';
import { Form, message } from 'antd';
import { shopProductApi } from '@/api';
import type { ShopProduct } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { initialProductSearchParams } from '../types';
import type { ProductSearchParams } from '../types';

export function useProductPage() {
  const canList = usePermission(PERMISSIONS.SHOP_PRODUCT.LIST);
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<ProductSearchParams>(initialProductSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingProduct, setEditingProduct] = useState<ShopProduct | null>(null);
  const [form] = Form.useForm();

  const loadProducts = async (pageNum = 1, pageSize = 10, keyword = searchParams.keyword) => {
      setLoading(true);
      try {
        const res = await shopProductApi.getList({ keyword: keyword || undefined, pageNum, pageSize });
        if (res?.code === 200) {
          const pageData = res.data;
          setProducts(pageData.records || []);
          setPagination({
            current: Number(pageData.current) || pageNum,
            pageSize: Number(pageData.size) || pageSize,
            total: Number(pageData.total) || 0,
          });
        } else {
          message.error(res?.message || '获取商品列表失败');
        }
      } catch {
        message.error('加载商品列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) loadProducts();
  }, [canList]);

  const handleSearch = () => loadProducts(1, pagination.pageSize, searchParams.keyword);

  const handleReset = () => {
    setSearchParams(initialProductSearchParams);
    loadProducts(1, pagination.pageSize, '');
  };

  const handleAdd = () => {
    setModalMode('add');
    setEditingProduct(null);
    form.resetFields();
    form.setFieldsValue({ stock: 0 });
    setModalVisible(true);
  };

  const handleEditPrice = (record: ShopProduct) => {
    setModalMode('edit');
    setEditingProduct(record);
    form.setFieldsValue({ salePrice: record.salePrice });
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (modalMode === 'edit' && editingProduct) {
        await shopProductApi.update(editingProduct.id, { salePrice: values.salePrice });
        message.success('售价修改成功');
      } else {
        await shopProductApi.create({
          productName: values.productName,
          costPrice: values.costPrice,
          salePrice: values.salePrice,
          stock: values.stock,
          source: values.source,
        });
        message.success('新增商品成功');
      }
      setModalVisible(false);
      loadProducts(pagination.current, pagination.pageSize);
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      message.error(modalMode === 'edit' ? '售价修改失败' : '新增商品失败');
    }
  };

  return {
    canList,
    products,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    modalVisible,
    setModalVisible,
    modalMode,
    editingProduct,
    form,
    loadProducts,
    handleSearch,
    handleReset,
    handleAdd,
    handleEditPrice,
    handleSave,
  };
}
