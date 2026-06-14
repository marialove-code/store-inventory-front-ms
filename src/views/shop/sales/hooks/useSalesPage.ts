import { useCallback, useEffect, useMemo, useState } from 'react';
import { Form, Modal, message } from 'antd';
import dayjs from 'dayjs';
import { notifyApiError, shopProductApi, shopRecordApi, shopSaleApi } from '@/api';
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
  const [saleYear, setSaleYear] = useState<number | undefined>();
  const [saleMonth, setSaleMonth] = useState<number | undefined>();
  const [saleDay, setSaleDay] = useState<number | undefined>();
  const [appliedSaleYear, setAppliedSaleYear] = useState<number | undefined>();
  const [appliedSaleMonth, setAppliedSaleMonth] = useState<number | undefined>();
  const [appliedSaleDay, setAppliedSaleDay] = useState<number | undefined>();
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
    } catch (err: unknown) {
      notifyApiError(err, '加载商品选项失败');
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
    async (
      pageNum = pagination.current,
      pageSize = pagination.pageSize,
      kw = appliedKeyword,
      year = appliedSaleYear,
      month = appliedSaleMonth,
      day = appliedSaleDay
    ) => {
      setLoading(true);
      try {
        const res: any = await shopRecordApi.getList({
          pageNum,
          pageSize,
          timeFilter: 'all',
          keyword: kw.trim() || undefined,
          saleYear: year,
          saleMonth: month,
          saleDay: day,
        });
        const page = parseShopPageData(res.data);
        setHistoryRecords(page.records.map(normalizeShopSaleRecord));
        setPagination({
          current: page.current,
          pageSize: page.pageSize,
          total: page.total,
        });
      } catch (err: unknown) {
        notifyApiError(err, '加载销售流水失败');
      } finally {
        setLoading(false);
      }
    },
    [appliedKeyword, appliedSaleYear, appliedSaleMonth, appliedSaleDay, pagination.current, pagination.pageSize]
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
      await shopSaleApi.create({
        productId: values.productId,
        quantity: values.quantity,
        salePrice: values.salePrice,
      });
      message.success('开单成功');
      form.resetFields();
      setBillingOpen(false);
      void loadProductOptions();
      void loadRevenueStats();
      void loadHistory(1, pagination.pageSize, appliedKeyword, appliedSaleYear, appliedSaleMonth, appliedSaleDay);
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      notifyApiError(err, '开单失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleHistorySearch = () => {
    setAppliedKeyword(keyword);
    setAppliedSaleYear(saleYear);
    setAppliedSaleMonth(saleMonth);
    setAppliedSaleDay(saleDay);
    void loadHistory(1, pagination.pageSize, keyword, saleYear, saleMonth, saleDay);
  };

  const handleHistoryReset = () => {
    setKeyword('');
    setAppliedKeyword('');
    setSaleYear(undefined);
    setSaleMonth(undefined);
    setSaleDay(undefined);
    setAppliedSaleYear(undefined);
    setAppliedSaleMonth(undefined);
    setAppliedSaleDay(undefined);
    void loadHistory(1, pagination.pageSize, '', undefined, undefined, undefined);
  };

  const handlePageChange = (current: number, pageSize: number) => {
    void loadHistory(current, pageSize, appliedKeyword, appliedSaleYear, appliedSaleMonth, appliedSaleDay);
  };

  const handleDeleteRecord = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该销售流水吗？删除后不可恢复。',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await shopRecordApi.remove(id);
          message.success('删除成功');
          void loadRevenueStats();
          void loadHistory(pagination.current, pagination.pageSize, appliedKeyword, appliedSaleYear, appliedSaleMonth, appliedSaleDay);
        } catch (err: unknown) {
          notifyApiError(err, '删除失败');
        }
      },
    });
  };

  const yearOptions = useMemo(() => {
    const currentYear = dayjs().year();
    return Array.from({ length: 6 }, (_, i) => currentYear - i).map((y) => ({
      value: y,
      label: `${y}年`,
    }));
  }, []);

  const monthOptions = useMemo(
    () => Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: `${i + 1}月` })),
    []
  );

  const dayOptions = useMemo(() => {
    if (!saleYear || !saleMonth) {
      return Array.from({ length: 31 }, (_, i) => ({ value: i + 1, label: `${i + 1}日` }));
    }
    const days = dayjs(`${saleYear}-${saleMonth}-01`).daysInMonth();
    return Array.from({ length: days }, (_, i) => ({ value: i + 1, label: `${i + 1}日` }));
  }, [saleYear, saleMonth]);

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
    saleYear,
    setSaleYear,
    saleMonth,
    setSaleMonth,
    saleDay,
    setSaleDay,
    yearOptions,
    monthOptions,
    dayOptions,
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
    handleDeleteRecord,
  };
}
