import { useMemo, useState } from 'react';
import { message } from 'antd';
import { mockLoginLogs, mockOperLogs } from '../../shared/mockData';
import type { LoginLogSearchParams, OperLogItem, OperLogSearchParams } from '../../shared/types';
import { exportOperLogsCsv, filterLoginLogs, filterOperLogs } from '../../shared/utils';

export function useProfileLogsPage() {
  const [loginSearch, setLoginSearch] = useState<LoginLogSearchParams>({ timeRange: null });
  const [operSearch, setOperSearch] = useState<OperLogSearchParams>({
    timeRange: null,
    module: undefined,
    operateType: undefined,
  });

  const [operDetailOpen, setOperDetailOpen] = useState(false);
  const [operDetailRecord, setOperDetailRecord] = useState<OperLogItem | null>(null);
  const [exportLoading, setExportLoading] = useState(false);

  const filteredLoginLogs = useMemo(
    () => filterLoginLogs(mockLoginLogs, loginSearch.timeRange),
    [loginSearch.timeRange]
  );

  const filteredOperLogs = useMemo(
    () =>
      filterOperLogs(mockOperLogs, {
        timeRange: operSearch.timeRange,
        module: operSearch.module,
        operateType: operSearch.operateType,
      }),
    [operSearch]
  );

  const handleOperExport = () => {
    setExportLoading(true);
    try {
      exportOperLogsCsv(filteredOperLogs);
      message.success(`已导出 ${filteredOperLogs.length} 条操作日志`);
    } finally {
      setExportLoading(false);
    }
  };

  const handleOperDetail = (record: OperLogItem) => {
    setOperDetailRecord(record);
    setOperDetailOpen(true);
  };

  return {
    loginSearch,
    setLoginSearch,
    operSearch,
    setOperSearch,
    filteredLoginLogs,
    filteredOperLogs,
    operDetailOpen,
    setOperDetailOpen,
    operDetailRecord,
    exportLoading,
    handleOperExport,
    handleOperDetail,
  };
}
