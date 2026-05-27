import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Form, message } from 'antd';
import { goodsProductApi, stockReceiptApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { buildTimeRange } from '../../shared/utils';
import type { GoodsOption, StockReceiptItem, StockReceiptSearchParams } from '../types';
import { initialStockReceiptSearchParams } from '../types';
import { normalizeReceipt } from '../utils';

export function useStockInPage() {
  const location = useLocation();
  const canList = usePermission(PERMISSIONS.STOCK_RECEIPT.LIST);
  const canAdd = usePermission(PERMISSIONS.STOCK_RECEIPT.ADD);
  const canDetail = usePermission(PERMISSIONS.STOCK_RECEIPT.DETAIL);

  const [list, setList] = useState<StockReceiptItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<StockReceiptSearchParams>(initialStockReceiptSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);
  const [goodsOptions, setGoodsOptions] = useState<GoodsOption[]>([]);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);

  const loadGoodsOptions = async () => {
    try {
      const res: any = await goodsProductApi.getList({ pageNum: 1, pageSize: 500 });
      if (res?.code === 200) {
        const records = res.data?.records || [];
        setGoodsOptions(
          records.map((p: Record<string, unknown>) => ({
            label: String(p.productName ?? p.goodsName ?? ''),
            value: String(p.id ?? ''),
            goodsName: String(p.productName ?? p.goodsName ?? ''),
          }))
        );
      }
    } catch {
      /* 商品选项加载失败不阻断 */
    }
  };

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: StockReceiptSearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    const time = buildTimeRange(query.timeRange);
    setLoading(true);
    try {
      const res: any = await stockReceiptApi.getList({
        receiptNo: query.receiptNo || undefined,
        goodsName: query.goodsName || undefined,
        ...time,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeReceipt(row)));
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取入库单列表失败');
      }
    } catch {
      message.error('加载入库单列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    loadList(1, pagination.pageSize);
    if (canAdd) loadGoodsOptions();
  }, [canList, canAdd]);

  useEffect(() => {
    const state = location.state as { goodsId?: string; goodsName?: string } | null;
    if (!canAdd || !state?.goodsId) return;
    form.setFieldsValue({ goodsId: state.goodsId });
    setModalVisible(true);
    window.history.replaceState({}, document.title);
  }, [canAdd, location.state]);

  const handleSearch = () => loadList(1, pagination.pageSize);
  const handleReset = () => {
    setSearchParams(initialStockReceiptSearchParams);
    loadList(1, pagination.pageSize, initialStockReceiptSearchParams);
  };
  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((p) => ({ ...p, current: page, pageSize }));
    loadList(page, pageSize);
  };

  const handleAdd = () => {
    form.resetFields();
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const opt = goodsOptions.find((g) => g.value === values.goodsId);
      setSaveLoading(true);
      const res: any = await stockReceiptApi.create({
        goodsId: values.goodsId,
        goodsName: opt?.goodsName || values.goodsName,
        receiptQty: values.receiptQty,
        remark: values.remark,
      });
      if (res?.code === 200) {
        message.success('入库成功');
        setModalVisible(false);
        loadList(1, pagination.pageSize);
      } else {
        message.error(res?.message || '入库失败');
      }
    } catch {
      /* 校验失败 */
    } finally {
      setSaveLoading(false);
    }
  };

  const handleViewDetail = async (record: StockReceiptItem) => {
    setDetailOpen(true);
    setDetailData(null);
    setDetailLoading(true);
    try {
      const res: any = await stockReceiptApi.getDetail(record.id);
      if (res?.code === 200) {
        setDetailData(res.data);
      } else {
        message.error(res?.message || '获取详情失败');
        setDetailOpen(false);
      }
    } catch {
      message.error('获取详情失败');
      setDetailOpen(false);
    } finally {
      setDetailLoading(false);
    }
  };

  return {
    canList,
    canAdd,
    canDetail,
    list,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    modalVisible,
    setModalVisible,
    form,
    saveLoading,
    goodsOptions,
    detailOpen,
    setDetailOpen,
    detailLoading,
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleAdd,
    handleSave,
    handleViewDetail,
  };
}
