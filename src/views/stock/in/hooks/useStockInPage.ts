import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Form, message } from 'antd';
import { goodsProductApi, stockReceiptApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { buildTimeRange } from '../../shared/utils';
import { mapProductsToGoodsOptions, mergePrefillGoodsOption } from '../../shared/goodsOptions';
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

  const prefillAppliedRef = useRef(false);
  const receiptPrefillRef = useRef<{ goodsId: string; goodsName: string } | null>(null);

  const loadGoodsOptions = async (prefill?: { goodsId: string; goodsName: string }) => {
    try {
      const res: any = await goodsProductApi.getList({ pageNum: 1, pageSize: 500 });
      if (res?.code === 200) {
        const records = res.data?.records || [];
        const options = mapProductsToGoodsOptions(records);
        setGoodsOptions(mergePrefillGoodsOption(options, prefill));
      } else if (prefill) {
        setGoodsOptions(mergePrefillGoodsOption([], prefill));
      }
    } catch {
      if (prefill) {
        setGoodsOptions(mergePrefillGoodsOption([], prefill));
      }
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
  }, [canList]);

  useEffect(() => {
    if (!canAdd) return;

    const state = location.state as { goodsId?: string; goodsName?: string } | null;
    const prefill =
      state?.goodsId && !prefillAppliedRef.current
        ? { goodsId: String(state.goodsId), goodsName: state.goodsName || '' }
        : undefined;

    const init = async () => {
      await loadGoodsOptions(prefill);
      if (prefill) {
        receiptPrefillRef.current = prefill;
        form.setFieldsValue({ goodsId: prefill.goodsId });
        setModalVisible(true);
        prefillAppliedRef.current = true;
        window.history.replaceState({}, document.title);
      }
    };

    void init();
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

  const handleAdd = async () => {
    form.resetFields();
    if (goodsOptions.length === 0) {
      await loadGoodsOptions();
    }
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const goodsId = String(values.goodsId);
      const opt = goodsOptions.find((g) => g.value === goodsId);
      setSaveLoading(true);
      const res: any = await stockReceiptApi.create({
        goodsId,
        goodsName: opt?.goodsName || receiptPrefillRef.current?.goodsName || '',
        receiptQty: values.receiptQty,
        remark: values.remark,
      });
      if (res?.code === 200) {
        message.success('入库成功');
        setModalVisible(false);
        receiptPrefillRef.current = null;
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
