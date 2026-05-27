import { useEffect, useState } from 'react';
import { message } from 'antd';
import { stockFlowApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { parseFilenameFromDisposition, saveBlobAsFile, tryParseBlobError } from '@/utils/common';
import { buildTimeRange } from '../../shared/utils';
import type { StockFlowItem, StockFlowSearchParams } from '../types';
import { initialStockFlowSearchParams } from '../types';
import { normalizeFlow } from '../utils';

export function useStockFlowPage() {
  const canList = usePermission(PERMISSIONS.STOCK_FLOW.LIST);
  const canDetail = usePermission(PERMISSIONS.STOCK_FLOW.DETAIL);
  const canExport = usePermission(PERMISSIONS.STOCK_FLOW.EXPORT);

  const [list, setList] = useState<StockFlowItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<StockFlowSearchParams>(initialStockFlowSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: StockFlowSearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    const time = buildTimeRange(query.timeRange);
    setLoading(true);
    try {
      const res: any = await stockFlowApi.getList({
        goodsName: query.goodsName || undefined,
        operateType: query.operateType || undefined,
        ...time,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeFlow(row)));
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取库存流水失败');
      }
    } catch {
      message.error('加载库存流水失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) loadList(1, pagination.pageSize);
  }, [canList]);

  const handleSearch = () => loadList(1, pagination.pageSize);
  const handleReset = () => {
    setSearchParams(initialStockFlowSearchParams);
    loadList(1, pagination.pageSize, initialStockFlowSearchParams);
  };
  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((p) => ({ ...p, current: page, pageSize }));
    loadList(page, pageSize);
  };

  const handleExport = async () => {
    const time = buildTimeRange(searchParams.timeRange);
    setExportLoading(true);
    try {
      const res = await stockFlowApi.export({
        goodsName: searchParams.goodsName || undefined,
        operateType: searchParams.operateType || undefined,
        ...time,
      });
      const blob = res.data as Blob;
      const errMsg = await tryParseBlobError(blob);
      if (errMsg) {
        message.error(errMsg);
        return;
      }
      const filename = parseFilenameFromDisposition(res.headers['content-disposition'], '库存流水.xlsx');
      saveBlobAsFile(blob, filename);
      message.success('导出成功');
    } catch {
      message.error('导出失败');
    } finally {
      setExportLoading(false);
    }
  };

  const handleViewDetail = async (record: StockFlowItem) => {
    setDetailOpen(true);
    setDetailData(null);
    setDetailLoading(true);
    try {
      const res: any = await stockFlowApi.getDetail(record.id);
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
    canDetail,
    canExport,
    list,
    loading,
    exportLoading,
    searchParams,
    setSearchParams,
    pagination,
    detailOpen,
    setDetailOpen,
    detailLoading,
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleExport,
    handleViewDetail,
  };
}
