import { useEffect, useState } from 'react';
import { Form, message } from 'antd';
import { stockListApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import type { StockListItem, StockListSearchParams } from '../types';
import { initialStockListSearchParams } from '../types';
import { normalizeStockList } from '../utils';

export function useStockListPage() {
  const canList = usePermission(PERMISSIONS.STOCK_LIST.LIST);
  const canEdit = usePermission(PERMISSIONS.STOCK_LIST.EDIT);
  const canDetail = usePermission(PERMISSIONS.STOCK_LIST.DETAIL);

  const [list, setList] = useState<StockListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<StockListSearchParams>(initialStockListSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [thresholdModalOpen, setThresholdModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<StockListItem | null>(null);
  const [thresholdForm] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: StockListSearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    setLoading(true);
    try {
      const res: any = await stockListApi.getList({
        goodsName: query.goodsName || undefined,
        categoryName: query.categoryName || undefined,
        stockStatus: query.stockStatus || undefined,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeStockList(row)));
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取库存列表失败');
      }
    } catch {
      message.error('加载库存列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) loadList(1, pagination.pageSize);
  }, [canList]);

  const handleSearch = () => loadList(1, pagination.pageSize);

  const handleReset = () => {
    setSearchParams(initialStockListSearchParams);
    loadList(1, pagination.pageSize, initialStockListSearchParams);
  };

  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((p) => ({ ...p, current: page, pageSize }));
    loadList(page, pageSize);
  };

  const handleEditThreshold = (record: StockListItem) => {
    setEditingRow(record);
    thresholdForm.setFieldsValue({ stock: record.stock, stockWarn: record.stockWarn });
    setThresholdModalOpen(true);
  };

  const handleSaveThreshold = async () => {
    if (!editingRow) return;
    try {
      const values = await thresholdForm.validateFields();
      setSaveLoading(true);
      const res: any = await stockListApi.updateStockWarn(editingRow.id, {
        stock: values.stock,
        stockWarn: values.stockWarn,
      });
      if (res?.code === 200) {
        message.success('库存已更新');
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

  const handleViewDetail = (record: StockListItem) => {
    setDetailData(record as unknown as Record<string, unknown>);
    setDetailOpen(true);
  };

  return {
    canList,
    canEdit,
    canDetail,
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
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleEditThreshold,
    handleSaveThreshold,
    handleViewDetail,
  };
}
