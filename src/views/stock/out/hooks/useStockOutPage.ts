import { useEffect, useState } from 'react';
import { Form, message } from 'antd';
import { getApiSuccessMessage, goodsProductApi, notifyApiError, stockOutboundApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { buildTimeRange } from '../../shared/utils';
import type { GoodsOption, StockOutboundItem, StockOutboundSearchParams } from '../types';
import { initialStockOutboundSearchParams } from '../types';
import { normalizeOutbound } from '../utils';

export function useStockOutPage() {
  const canList = usePermission(PERMISSIONS.STOCK_OUTBOUND.LIST);
  const canAdd = usePermission(PERMISSIONS.STOCK_OUTBOUND.ADD);
  const canDetail = usePermission(PERMISSIONS.STOCK_OUTBOUND.DETAIL);

  const [list, setList] = useState<StockOutboundItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<StockOutboundSearchParams>(initialStockOutboundSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);
  const [goodsOptions, setGoodsOptions] = useState<GoodsOption[]>([]);

  const [detailOpen, setDetailOpen] = useState(false);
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
      /* ignore */
    }
  };

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: StockOutboundSearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    const time = buildTimeRange(query.timeRange);
    setLoading(true);
    try {
      const res: any = await stockOutboundApi.getList({
        outboundNo: query.outboundNo || undefined,
        goodsName: query.goodsName || undefined,
        ...time,
        pageNum,
        pageSize,
      });
      const pageData = res.data;
      setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeOutbound(row)));
      setPagination({
        current: Number(pageData.current) || pageNum,
        pageSize: Number(pageData.size) || pageSize,
        total: Number(pageData.total) || 0,
      });
    } catch (err: unknown) {
      notifyApiError(err, '加载出库单列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    loadList(1, pagination.pageSize);
    if (canAdd) loadGoodsOptions();
  }, [canList, canAdd]);

  const handleSearch = () => loadList(1, pagination.pageSize);
  const handleReset = () => {
    setSearchParams(initialStockOutboundSearchParams);
    loadList(1, pagination.pageSize, initialStockOutboundSearchParams);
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
      const res = await stockOutboundApi.create({
        goodsId: values.goodsId,
        goodsName: opt?.goodsName || values.goodsName,
        outboundQty: values.outboundQty,
        remark: values.remark,
      });
      message.success(getApiSuccessMessage(res, '出库成功'));
      setModalVisible(false);
      loadList(1, pagination.pageSize);
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      notifyApiError(err, '出库失败');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleViewDetail = (record: StockOutboundItem) => {
    setDetailData(record as unknown as Record<string, unknown>);
    setDetailOpen(true);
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
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleAdd,
    handleSave,
    handleViewDetail,
  };
}
