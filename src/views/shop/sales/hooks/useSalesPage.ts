import { useEffect, useMemo, useState } from 'react';
import { Form, message } from 'antd';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { useKeeperShopStore } from '../../shared/store';
import {
  calcMonthRevenue,
  calcTodayStats,
  filterRecordsByProductName,
} from '../../shared/utils';
import type { KeeperSaleRecord } from '../../shared/types';

export function useSalesPage() {
  const canList = usePermission(PERMISSIONS.SHOP_SALE.LIST);
  const products = useKeeperShopStore((s) => s.products);
  const records = useKeeperShopStore((s) => s.records);
  const createSale = useKeeperShopStore((s) => s.createSale);

  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailRecord, setDetailRecord] = useState<KeeperSaleRecord | null>(null);
  const [billingOpen, setBillingOpen] = useState(false);

  const productId = Form.useWatch('productId', form);
  const quantity = Form.useWatch('quantity', form) ?? 1;

  const todayStats = useMemo(() => calcTodayStats(records), [records]);
  const monthRevenue = useMemo(() => calcMonthRevenue(records), [records]);

  const sortedRecords = useMemo(
    () =>
      [...records].sort(
        (a, b) => new Date(b.saleTime).getTime() - new Date(a.saleTime).getTime()
      ),
    [records]
  );

  const filteredRecords = useMemo(
    () => filterRecordsByProductName(sortedRecords, appliedKeyword),
    [sortedRecords, appliedKeyword]
  );

  const pageRecords = useMemo(() => {
    const start = (pagination.current - 1) * pagination.pageSize;
    return filteredRecords.slice(start, start + pagination.pageSize);
  }, [filteredRecords, pagination]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === productId) ?? null,
    [products, productId]
  );

  const totalAmount = useMemo(() => {
    if (!selectedProduct) return 0;
    return Number((selectedProduct.salePrice * quantity).toFixed(2));
  }, [selectedProduct, quantity]);

  useEffect(() => {
    if (!productId) {
      form.setFieldValue('salePrice', undefined);
      return;
    }
    const product = products.find((p) => p.id === productId);
    if (product) {
      form.setFieldValue('salePrice', product.salePrice);
    }
  }, [productId, products, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      const result = createSale({
        productId: values.productId,
        quantity: values.quantity,
      });
      if (result.ok) {
        message.success('开单成功');
        form.resetFields();
        setBillingOpen(false);
      } else {
        message.error(result.message);
      }
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      message.error('开单失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleHistorySearch = () => {
    setAppliedKeyword(keyword);
    setPagination((p) => ({ ...p, current: 1 }));
  };

  const handleHistoryReset = () => {
    setKeyword('');
    setAppliedKeyword('');
    setPagination((p) => ({ ...p, current: 1 }));
  };

  const handlePageChange = (current: number, pageSize: number) => {
    setPagination({ current, pageSize });
  };

  const handleViewDetail = (record: KeeperSaleRecord) => {
    setDetailRecord(record);
    setDetailOpen(true);
  };

  const handleOpenBilling = () => {
    form.resetFields();
    form.setFieldsValue({ quantity: 1 });
    setBillingOpen(true);
  };

  const handleCloseBilling = () => {
    setBillingOpen(false);
    form.resetFields();
  };

  return {
    canList,
    form,
    products,
    submitting,
    totalAmount,
    todayRevenue: todayStats.revenue,
    monthRevenue,
    keyword,
    setKeyword,
    historyRecords: pageRecords,
    historyPagination: { ...pagination, total: filteredRecords.length },
    detailOpen,
    setDetailOpen,
    detailRecord,
    billingOpen,
    handleOpenBilling,
    handleCloseBilling,
    handleSubmit,
    handleHistorySearch,
    handleHistoryReset,
    handlePageChange,
    handleViewDetail,
  };
}
