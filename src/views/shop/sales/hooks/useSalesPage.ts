import { useCallback, useEffect, useMemo, useState } from 'react';
import { Form, message } from 'antd';
import { shopProductApi, shopRecordApi, shopSaleApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import {
  normalizeShopProduct,
  normalizeShopSaleRecord,
  parseShopPageData,
  parseShopProductList,
} from '../../shared/normalize';
import { calcMonthRevenue, calcTodayStats } from '../../shared/utils';
import type { KeeperProduct, KeeperSaleRecord } from '../../shared/types';

export function useSalesPage() {
  const canList = usePermission(PERMISSIONS.SHOP_SALE.LIST);

  const [form] = Form.useForm();
  const [products, setProducts] = useState<KeeperProduct[]>([]);
  const [historyRecords, setHistoryRecords] = useState<KeeperSaleRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [productsLoading, setProductsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [todayRevenue, setTodayRevenue] = useState(0);
  const [monthRevenue, setMonthRevenue] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailRecord, setDetailRecord] = useState<KeeperSaleRecord | null>(null);
  const [billingOpen, setBillingOpen] = useState(false);

  const productId = Form.useWatch('productId', form);
  const quantity = Form.useWatch('quantity', form) ?? 1;
  const salePrice = Form.useWatch('salePrice', form);

  const totalAmount = useMemo(() => {
    const price = Number(salePrice);
    const qty = Number(quantity);
    if (!Number.isFinite(price) || !Number.isFinite(qty) || price < 0 || qty < 1) return 0;
    return Number((price * qty).toFixed(2));
  }, [salePrice, quantity]);

  const loadProductOptions = useCallback(async () => {
    setProductsLoading(true);
    try {
      const res: any = await shopProductApi.getOptions();
      if (res?.code === 200) {
        setProducts(parseShopProductList(res.data).map(normalizeShopProduct));
      }
    } catch {
      message.error('加载商品选项失败');
    } finally {
      setProductsLoading(false);
    }
  }, []);

  const loadRevenueStats = useCallback(async () => {
    try {
      const [todayRes, allRes]: any[] = await Promise.all([
        shopRecordApi.getList({ timeFilter: 'today', pageNum: 1, pageSize: 1000 }),
        shopRecordApi.getList({ timeFilter: 'all', pageNum: 1, pageSize: 2000 }),
      ]);
      if (todayRes?.code === 200) {
        const todayRecords = parseShopPageData(todayRes.data).records.map(normalizeShopSaleRecord);
        setTodayRevenue(calcTodayStats(todayRecords).revenue);
      }
      if (allRes?.code === 200) {
        const allRecords = parseShopPageData(allRes.data).records.map(normalizeShopSaleRecord);
        setMonthRevenue(calcMonthRevenue(allRecords));
      }
    } catch {
      /* 营收统计失败不阻断主流程 */
    }
  }, []);

  const loadHistory = useCallback(
    async (pageNum = pagination.current, pageSize = pagination.pageSize, kw = appliedKeyword) => {
      setLoading(true);
      try {
        const res: any = await shopRecordApi.getList({
          pageNum,
          pageSize,
          timeFilter: 'all',
          keyword: kw.trim() || undefined,
        });
        if (res?.code === 200) {
          const page = parseShopPageData(res.data);
          setHistoryRecords(page.records.map(normalizeShopSaleRecord));
          setPagination({
            current: page.current,
            pageSize: page.pageSize,
            total: page.total,
          });
        } else {
          message.error(res?.message || '获取销售流水失败');
        }
      } catch {
        message.error('加载销售流水失败');
      } finally {
        setLoading(false);
      }
    },
    [appliedKeyword, pagination.current, pagination.pageSize]
  );

  useEffect(() => {
    if (!canList) return;
    void loadRevenueStats();
    void loadHistory(1, pagination.pageSize, appliedKeyword);
  }, [canList]);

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
      const res: any = await shopSaleApi.create({
        productId: values.productId,
        quantity: values.quantity,
        salePrice: values.salePrice,
      });
      if (res?.code === 200) {
        message.success('开单成功');
        form.resetFields();
        setBillingOpen(false);
        void loadProductOptions();
        void loadRevenueStats();
        void loadHistory(1, pagination.pageSize, appliedKeyword);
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

  const handleHistorySearch = () => {
    setAppliedKeyword(keyword);
    void loadHistory(1, pagination.pageSize, keyword);
  };

  const handleHistoryReset = () => {
    setKeyword('');
    setAppliedKeyword('');
    void loadHistory(1, pagination.pageSize, '');
  };

  const handlePageChange = (current: number, pageSize: number) => {
    void loadHistory(current, pageSize, appliedKeyword);
  };

  const handleViewDetail = (record: KeeperSaleRecord) => {
    setDetailRecord(record);
    setDetailOpen(true);
  };

  const handleOpenBilling = () => {
    form.resetFields();
    form.setFieldsValue({ quantity: 1 });
    setBillingOpen(true);
    void loadProductOptions();
  };

  const handleCloseBilling = () => {
    setBillingOpen(false);
    form.resetFields();
  };

  return {
    canList,
    form,
    products,
    productsLoading,
    submitting,
    loading,
    totalAmount,
    todayRevenue,
    monthRevenue,
    keyword,
    setKeyword,
    historyRecords,
    historyPagination: pagination,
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
