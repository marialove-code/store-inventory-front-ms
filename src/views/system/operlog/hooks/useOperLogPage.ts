import { useEffect, useState } from 'react';
import { message } from 'antd';
import type { TablePaginationConfig } from 'antd/es/table';
import { operLogApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { parseExportError, parseFilenameFromDisposition, saveBlobAsFile, tryParseBlobError } from '@/utils/common';
import type { OperLogSearchParams, SystemOperLogItem } from '../types';
import { initialOperLogSearchParams } from '../types';
import { normalizeOperLogItem, toOperLogExportParams, toOperLogListParams } from '../utils';

function toRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

export interface UseOperLogPageOptions {
  /** system：系统管理（需权限）；my：我的日志（/system/login/mylog/**，无需权限） */
  scope?: 'system' | 'my';
}

export function useOperLogPage(options: UseOperLogPageOptions = {}) {
  const isMy = options.scope === 'my';
  const systemCanList = usePermission(PERMISSIONS.OPER_LOG.LIST);
  const systemCanExport = usePermission(PERMISSIONS.OPER_LOG.EXPORT);
  const canList = isMy || systemCanList;
  const canExport = isMy || systemCanExport;
  const [list, setList] = useState<SystemOperLogItem[]>([]);
  const [searchParams, setSearchParams] = useState<OperLogSearchParams>(initialOperLogSearchParams);
  const [appliedParams, setAppliedParams] = useState<OperLogSearchParams>(initialOperLogSearchParams);
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailRecord, setDetailRecord] = useState<SystemOperLogItem | null>(null);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const loadLogs = async (pageNum: number, pageSize: number, params: OperLogSearchParams) => {
    setLoading(true);
    try {
      const res = await (isMy ? operLogApi.myList : operLogApi.getList)(
        toOperLogListParams(params, pageNum, pageSize)
      );
      if (res?.code === 200) {
        const pageData = res.data;
        const records = Array.isArray(pageData?.records) ? pageData.records : [];
        setList(records.map((item) => normalizeOperLogItem(toRecord(item))));
        setPagination({
          current: Number(pageData?.current) || pageNum,
          pageSize: Number(pageData?.size) || pageSize,
          total: Number(pageData?.total) || 0,
        });
      } else {
        message.error(res?.message || '获取操作日志失败');
        setList([]);
        setPagination((prev) => ({ ...prev, total: 0 }));
      }
    } catch {
      message.error('加载操作日志失败');
      setList([]);
      setPagination((prev) => ({ ...prev, total: 0 }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) {
      const initial = initialOperLogSearchParams();
      loadLogs(1, 10, initial);
    }
  }, [canList]);

  const handleSearch = () => {
    const next = { ...searchParams };
    setAppliedParams(next);
    loadLogs(1, pagination.pageSize, next);
  };

  const handleReset = () => {
    const initial = initialOperLogSearchParams();
    setSearchParams(initial);
    setAppliedParams(initial);
    loadLogs(1, pagination.pageSize, initial);
  };

  const handleRefresh = () => {
    loadLogs(pagination.current, pagination.pageSize, appliedParams);
  };

  const handleExport = async () => {
    if (!canExport) {
      message.error('无权限导出操作日志');
      return;
    }
    setExportLoading(true);
    try {
      const res = await (isMy ? operLogApi.myExport : operLogApi.export)(
        toOperLogExportParams(appliedParams)
      );
      const blob = res.data as Blob;
      const errMsg = await tryParseBlobError(blob);
      if (errMsg) {
        message.error(errMsg);
        return;
      }
      const filename = parseFilenameFromDisposition(
        res.headers['content-disposition'],
        '操作日志.xlsx'
      );
      saveBlobAsFile(blob, filename);
      message.success('导出成功');
    } catch (error) {
      message.error(await parseExportError(error));
    } finally {
      setExportLoading(false);
    }
  };

  const handleTableChange = (pag: TablePaginationConfig) => {
    const current = pag.current ?? 1;
    const pageSize = pag.pageSize ?? 10;
    loadLogs(current, pageSize, appliedParams);
  };

  const handleViewDetail = (record: SystemOperLogItem) => {
    setDetailRecord(record);
    setDetailOpen(true);
  };

  return {
    canList,
    canExport,
    searchParams,
    setSearchParams,
    list,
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
