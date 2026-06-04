import { useMemo, useState } from 'react';
import { Form, message } from 'antd';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { useKeeperShopStore } from '../../shared/store';
import { filterProductsByKeyword } from '../../shared/utils';
import type { KeeperProduct } from '../../shared/types';

export function useProductPage() {
  const canList = usePermission(PERMISSIONS.SHOP_PRODUCT.LIST);
  const products = useKeeperShopStore((s) => s.products);
  const addProduct = useKeeperShopStore((s) => s.addProduct);
  const restockProduct = useKeeperShopStore((s) => s.restockProduct);

  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingProduct, setEditingProduct] = useState<KeeperProduct | null>(null);
  const [form] = Form.useForm();

  const filtered = useMemo(
    () => filterProductsByKeyword(products, appliedKeyword),
    [products, appliedKeyword]
  );

  const pageList = useMemo(() => {
    const start = (pagination.current - 1) * pagination.pageSize;
    return filtered.slice(start, start + pagination.pageSize);
  }, [filtered, pagination]);

  const handleSearch = () => {
    setAppliedKeyword(keyword);
    setPagination((p) => ({ ...p, current: 1 }));
  };

  const handleReset = () => {
    setKeyword('');
    setAppliedKeyword('');
    setPagination((p) => ({ ...p, current: 1 }));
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
      receiptQty: 0,
      costPrice: record.costPrice,
      salePrice: record.salePrice,
    });
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (modalMode === 'edit' && editingProduct) {
        restockProduct(editingProduct.id, {
          receiptQty: values.receiptQty ?? 0,
          costPrice: values.costPrice,
          salePrice: values.salePrice,
        });
        message.success('补货/调价成功');
      } else {
        addProduct({
          productName: values.productName,
          costPrice: values.costPrice ?? 0,
          salePrice: values.salePrice,
          stock: values.stock,
        });
        message.success('新增商品成功');
      }
      setModalVisible(false);
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      message.error(modalMode === 'edit' ? '保存失败' : '新增失败');
    }
  };

  const handlePageChange = (current: number, pageSize: number) => {
    setPagination({ current, pageSize });
  };

  return {
    canList,
    keyword,
    setKeyword,
    products: pageList,
    total: filtered.length,
    pagination: { ...pagination, total: filtered.length },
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
  };
}
