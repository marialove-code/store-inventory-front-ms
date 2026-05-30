import { useEffect, useState } from 'react';
import { Form, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { stockWarnApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import type { StockWarnItem, StockWarnSearchParams } from '../types';
import { initialStockWarnSearchParams } from '../types';
import { normalizeWarn } from '../utils';

export function useStockWarnPage() {
  const navigate = useNavigate();
  const canList = usePermission(PERMISSIONS.STOCK_WARN.LIST);
  const canEdit = usePermission(PERMISSIONS.STOCK_WARN.EDIT);
  const canDetail = usePermission(PERMISSIONS.STOCK_WARN.DETAIL);
  const canReceipt = usePermission(PERMISSIONS.STOCK_WARN.RECEIPT);

  const [list, setList] = useState<StockWarnItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<StockWarnSearchParams>(initialStockWarnSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [thresholdModalOpen, setThresholdModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<StockWarnItem | null>(null);
  const [thresholdForm] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: StockWarnSearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    setLoading(true);
    try {
      const res: any = await stockWarnApi.getList({
        goodsName: query.goodsName || undefined,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeWarn(row)));
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取预警列表失败');
      }
    } catch {
      message.error('加载预警列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) loadList(1, pagination.pageSize);
  }, [canList]);

  const handleSearch = () => loadList(1, pagination.pageSize);
  const handleReset = () => {
    setSearchParams(initialStockWarnSearchParams);
    loadList(1, pagination.pageSize, initialStockWarnSearchParams);
  };
  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((p) => ({ ...p, current: page, pageSize }));
    loadList(page, pageSize);
  };

  const handleEditThreshold = (record: StockWarnItem) => {
    setEditingRow(record);
    thresholdForm.setFieldsValue({ stockWarn: record.stockWarn });
    setThresholdModalOpen(true);
  };

  const handleSaveThreshold = async () => {
    if (!editingRow) return;
    try {
      const values = await thresholdForm.validateFields();
      setSaveLoading(true);
      const res: any = await stockWarnApi.updateStockWarn(editingRow.id, values.stockWarn);
      if (res?.code === 200) {
        message.success('预警阈值已更新');
        setThresholdModalOpen(false);
        loadList();
      } else {
        message.error(res?.message || '更新失败');
      }
    } catch {
      /* 校验失败 */
    } finally {
      setSaveLoading(false);
    }
  };

  const handleGoReceipt = (record: StockWarnItem) => {
    if (!record.goodsId) {
      message.warning('缺少商品 ID，请手动选择商品');
      navigate('/stock/in');
      return;
    }
    navigate('/stock/in', {
      state: { goodsId: record.goodsId, goodsName: record.goodsName },
    });
  };

  const handleViewDetail = async (record: StockWarnItem) => {
    setDetailOpen(true);
    setDetailData(null);
    setDetailLoading(true);
    try {
      const res: any = await stockWarnApi.getDetail(record.id);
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
    canEdit,
    canDetail,
    canReceipt,
    list,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    thresholdModalOpen,
    setThresholdModalOpen,
    editingRow,
    thresholdForm,
    saveLoading,
    detailOpen,
    setDetailOpen,
    detailLoading,
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleEditThreshold,
    handleSaveThreshold,
    handleGoReceipt,
    handleViewDetail,
  };
}
