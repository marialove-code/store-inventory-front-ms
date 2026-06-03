import { useEffect, useState } from 'react';
import { message, Modal } from 'antd';
import type { TablePaginationConfig } from 'antd/es/table';
import { loginLogApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { parseExportError, parseFilenameFromDisposition, saveBlobAsFile, tryParseBlobError } from '@/utils/common';
import type { LoginLogSearchParams, SystemLoginLogItem } from '../types';
import { initialLoginLogSearchParams } from '../types';
import { normalizeLoginLogItem, toLoginLogExportParams, toLoginLogListParams } from '../utils';

function toRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

export interface UseLoginLogPageOptions {
  /** system：系统管理（需权限）；my：我的日志（/system/login/mylog/**，无需权限） */
  scope?: 'system' | 'my';
}

export function useLoginLogPage(options: UseLoginLogPageOptions = {}) {
  const isMy = options.scope === 'my';
  const systemCanList = usePermission(PERMISSIONS.LOGIN_LOG.LIST);
  const systemCanExport = usePermission(PERMISSIONS.LOGIN_LOG.EXPORT);
  const systemCanClear = usePermission(PERMISSIONS.LOGIN_LOG.CLEAR);
  const canList = isMy || systemCanList;
  const canExport = isMy || systemCanExport;
  const canClear = !isMy && systemCanClear;
  const [list, setList] = useState<SystemLoginLogItem[]>([]);
  const [searchParams, setSearchParams] = useState<LoginLogSearchParams>(initialLoginLogSearchParams);
  const [appliedParams, setAppliedParams] = useState<LoginLogSearchParams>(initialLoginLogSearchParams);
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailRecord, setDetailRecord] = useState<SystemLoginLogItem | null>(null);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const loadLogs = async (
    pageNum: number,
    pageSize: number,
    params: LoginLogSearchParams
  ) => {
    setLoading(true);
    try {
      const res = await (isMy ? loginLogApi.myList : loginLogApi.getList)(
        toLoginLogListParams(params, pageNum, pageSize)
      );
      if (res?.code === 200) {
        const pageData = res.data;
        const records = Array.isArray(pageData?.records) ? pageData.records : [];
        setList(records.map((item) => normalizeLoginLogItem(toRecord(item))));
        setPagination({
          current: Number(pageData?.current) || pageNum,
          pageSize: Number(pageData?.size) || pageSize,
          total: Number(pageData?.total) || 0,
        });
      } else {
        message.error(res?.message || '获取登录日志失败');
        setList([]);
        setPagination((prev) => ({ ...prev, total: 0 }));
      }
    } catch {
      message.error('加载登录日志失败');
      setList([]);
      setPagination((prev) => ({ ...prev, total: 0 }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) {
      const initial = initialLoginLogSearchParams();
      loadLogs(1, 10, initial);
    }
  }, [canList]);

  const handleSearch = () => {
    const next = { ...searchParams };
    setAppliedParams(next);
    loadLogs(1, pagination.pageSize, next);
  };

  const handleReset = () => {
    const initial = initialLoginLogSearchParams();
    setSearchParams(initial);
    setAppliedParams(initial);
    loadLogs(1, pagination.pageSize, initial);
  };

  const handleRefresh = () => {
    loadLogs(pagination.current, pagination.pageSize, appliedParams);
  };

  const handleTableChange = (pag: TablePaginationConfig) => {
    const current = pag.current ?? 1;
    const pageSize = pag.pageSize ?? 10;
    loadLogs(current, pageSize, appliedParams);
  };

  const handleExport = async () => {
    if (!canExport) {
      message.error('无权限导出登录日志');
      return;
    }
    setExportLoading(true);
    try {
      const res = await (isMy ? loginLogApi.myExport : loginLogApi.export)(
        toLoginLogExportParams(appliedParams)
      );
      const blob = res.data as Blob;
      const errMsg = await tryParseBlobError(blob);
      if (errMsg) {
        message.error(errMsg);
        return;
      }
      const filename = parseFilenameFromDisposition(
        res.headers['content-disposition'],
        '登录日志.xlsx'
      );
      saveBlobAsFile(blob, filename);
      message.success('导出成功');
    } catch (error) {
      message.error(await parseExportError(error));
    } finally {
      setExportLoading(false);
    }
  };

  const handleClear = () => {
    if (!canClear) {
      message.error('无权限清空登录日志');
      return;
    }
    Modal.confirm({
      title: '清空登录日志',
      content: '确定清空全部登录日志吗？此操作不可恢复。',
      okText: '确定清空',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          const res = await loginLogApi.clear();
          if (res?.code === 200) {
            message.success('已清空登录日志');
            loadLogs(1, pagination.pageSize, appliedParams);
          } else {
            message.error(res?.message || '清空登录日志失败');
          }
        } catch {
          message.error('清空登录日志失败');
        }
      },
    });
  };

  const handleViewDetail = (record: SystemLoginLogItem) => {
    setDetailRecord(record);
    setDetailOpen(true);
  };

  return {
    canList,
    canExport,
    canClear,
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
    handleClear,
    handleTableChange,
    handleViewDetail,
  };
}
