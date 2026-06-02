import { useState, useEffect, useMemo } from 'react';
import { Form, message } from 'antd';
import { shopProductApi, shopSaleApi } from '@/api';
import type { ShopProductOption } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';

export function useSalesPage() {
  const canList = usePermission(PERMISSIONS.SHOP_SALE.LIST);
  const [form] = Form.useForm();
  const [options, setOptions] = useState<ShopProductOption[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ShopProductOption | null>(null);

  const productId = Form.useWatch('productId', form);
  const quantity = Form.useWatch('quantity', form) ?? 1;

  const loadOptions = async () => {
    setLoadingOptions(true);
    try {
      const res = await shopProductApi.getOptions();
      if (res?.code === 200) {
        setOptions(Array.isArray(res.data) ? res.data : []);
      } else {
        message.error(res?.message || '获取商品列表失败');
      }
    } catch {
      message.error('加载商品列表失败');
    } finally {
      setLoadingOptions(false);
    }
  };

  useEffect(() => {
    if (canList) loadOptions();
  }, [canList]);

  useEffect(() => {
    if (!productId) {
      setSelectedProduct(null);
      form.setFieldValue('salePrice', undefined);
      return;
    }
    const product = options.find((item) => item.id === productId) ?? null;
    setSelectedProduct(product);
    if (product) {
      form.setFieldValue('salePrice', product.salePrice);
    }
  }, [productId, options, form]);

  const totalAmount = useMemo(() => {
    if (!selectedProduct) return 0;
    return Number((selectedProduct.salePrice * quantity).toFixed(2));
  }, [selectedProduct, quantity]);

  const profit = useMemo(() => {
    if (!selectedProduct) return 0;
    const cost = selectedProduct.costPrice ?? 0;
    return Number(((selectedProduct.salePrice - cost) * quantity).toFixed(2));
  }, [selectedProduct, quantity]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const product = options.find((item) => item.id === values.productId);
      if (!product) {
        message.error('请选择有效商品');
        return;
      }
      if (values.quantity > product.stock) {
        message.error(`库存不足，当前库存 ${product.stock}`);
        return;
      }
      setSubmitting(true);
      const res = await shopSaleApi.create({
        productId: values.productId,
        quantity: values.quantity,
      });
      if (res?.code === 200) {
        message.success('开单成功');
        form.resetFields();
        form.setFieldsValue({ quantity: 1 });
        setSelectedProduct(null);
        loadOptions();
      } else {
        message.error(res?.message || '开单失败');
      }
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      message.error('开单失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
    form.setFieldsValue({ quantity: 1 });
    setSelectedProduct(null);
  };

  return {
    canList,
    form,
    options,
    loadingOptions,
    submitting,
    selectedProduct,
    totalAmount,
    profit,
    handleSubmit,
    handleReset,
  };
}
