import { useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import type { TablePaginationConfig } from 'antd/es/table';
import { mockSystemOperLogs } from '../mockData';
import type { OperLogSearchParams, SystemOperLogItem } from '../types';
import { initialOperLogSearchParams } from '../types';
import { exportOperLogsCsv, filterOperLogs, toOperLogListParams } from '../utils';

export function useOperLogPage() {
  const [allLogs] = useState<SystemOperLogItem[]>(mockSystemOperLogs);
  const [searchParams, setSearchParams] = useState<OperLogSearchParams>(initialOperLogSearchParams);
  const [appliedParams, setAppliedParams] = useState<OperLogSearchParams>(initialOperLogSearchParams);
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailRecord, setDetailRecord] = useState<SystemOperLogItem | null>(null);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const filteredList = useMemo(
    () => filterOperLogs(allLogs, appliedParams),
    [allLogs, appliedParams]
  );

  const pageList = useMemo(() => {
    const { current, pageSize } = pagination;
    const start = (current - 1) * pageSize;
    return filteredList.slice(start, start + pageSize);
  }, [filteredList, pagination.current, pagination.pageSize]);

  useEffect(() => {
    setPagination((prev) => {
      const total = filteredList.length;
      const maxPage = Math.max(1, Math.ceil(total / prev.pageSize) || 1);
      return {
        ...prev,
        total,
        current: Math.min(prev.current, maxPage),
      };
    });
  }, [filteredList.length]);

  const handleSearch = () => {
    setAppliedParams({ ...searchParams });
    setPagination((prev) => ({ ...prev, current: 1 }));
  };

  const handleReset = () => {
    const initial = initialOperLogSearchParams();
    setSearchParams(initial);
    setAppliedParams(initial);
    setPagination((prev) => ({ ...prev, current: 1 }));
  };

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const _apiParams = toOperLogListParams(appliedParams, pagination.current, pagination.pageSize);
      void _apiParams;
      await new Promise((r) => setTimeout(r, 280));
      message.success('已刷新');
      // 对接：const res = await operLogApi.getList(_apiParams); ...
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    setExportLoading(true);
    try {
      exportOperLogsCsv(filteredList);
      message.success(`已导出 ${filteredList.length} 条操作日志（模拟 Excel/CSV）`);
      // 对接：operLogApi.export(toOperLogListParams(appliedParams, 1, filteredList.length))
    } finally {
      setExportLoading(false);
    }
  };

  const handleTableChange = (pag: TablePaginationConfig) => {
    setPagination({
      current: pag.current ?? 1,
      pageSize: pag.pageSize ?? 10,
      total: filteredList.length,
    });
  };

  const handleViewDetail = (record: SystemOperLogItem) => {
    setDetailRecord(record);
    setDetailOpen(true);
  };

  return {
    searchParams,
    setSearchParams,
    pageList,
    loading,
    exportLoading,
    pagination,
    detailOpen,
    setDetailOpen,
    detailRecord,
    handleSearch,
    handleReset,
    handleRefresh,
    handleExport,
    handleTableChange,
    handleViewDetail,
  };
}
