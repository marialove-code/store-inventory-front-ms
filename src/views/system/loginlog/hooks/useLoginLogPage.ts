import { useEffect, useMemo, useState } from 'react';
import { message, Modal } from 'antd';
import type { TablePaginationConfig } from 'antd/es/table';
import { mockSystemLoginLogs } from '../mockData';
import type { LoginLogSearchParams, SystemLoginLogItem } from '../types';
import { initialLoginLogSearchParams } from '../types';
import { exportLoginLogsCsv, filterLoginLogs, toLoginLogListParams } from '../utils';

export function useLoginLogPage() {
  const [allLogs, setAllLogs] = useState<SystemLoginLogItem[]>(mockSystemLoginLogs);
  const [searchParams, setSearchParams] = useState<LoginLogSearchParams>(initialLoginLogSearchParams);
  const [appliedParams, setAppliedParams] = useState<LoginLogSearchParams>(initialLoginLogSearchParams);
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailRecord, setDetailRecord] = useState<SystemLoginLogItem | null>(null);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const filteredList = useMemo(
    () => filterLoginLogs(allLogs, appliedParams),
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
    const initial = initialLoginLogSearchParams();
    setSearchParams(initial);
    setAppliedParams(initial);
    setPagination((prev) => ({ ...prev, current: 1 }));
  };

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const _apiParams = toLoginLogListParams(appliedParams, pagination.current, pagination.pageSize);
      void _apiParams;
      await new Promise((r) => setTimeout(r, 280));
      if (allLogs.length === 0) {
        setAllLogs([...mockSystemLoginLogs]);
      }
      message.success('已刷新');
      // 对接：const res = await loginLogApi.getList(_apiParams); setAllLogs(res.data.records)
    } finally {
      setLoading(false);
    }
  };

  const handleTableChange = (pag: TablePaginationConfig) => {
    setPagination({
      current: pag.current ?? 1,
      pageSize: pag.pageSize ?? 10,
      total: filteredList.length,
    });
  };

  const handleExport = () => {
    setExportLoading(true);
    try {
      exportLoginLogsCsv(filteredList);
      message.success(`已导出 ${filteredList.length} 条登录日志（模拟 Excel/CSV）`);
      // 对接：loginLogApi.export(toLoginLogListParams(appliedParams, 1, filteredList.length))
    } finally {
      setExportLoading(false);
    }
  };

  const handleClear = () => {
    Modal.confirm({
      title: '清空登录日志',
      content: '确定清空全部登录日志吗？此操作不可恢复（当前为模拟数据）。',
      okText: '确定清空',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        setAllLogs([]);
        setPagination((prev) => ({ ...prev, current: 1, total: 0 }));
        message.success('已清空登录日志（模拟）');
        // 对接：await loginLogApi.clear()
      },
    });
  };

  const handleViewDetail = (record: SystemLoginLogItem) => {
    setDetailRecord(record);
    setDetailOpen(true);
  };

  return {
    searchParams,
    setSearchParams,
    pageList,
    filteredList,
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
    handleClear,
    handleTableChange,
    handleViewDetail,
  };
}
