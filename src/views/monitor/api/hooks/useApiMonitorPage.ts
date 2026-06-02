import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { monitorApiApi } from '@/api';
import type { ApiMonitorVo } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { ADMIN_PRIMARY } from '@/constants';
import { buildSingleTrendOption } from '../../shared/chartTheme';
import { buildTimeRange } from '../../shared/utils';
import type { ApiMonitorSearchParams } from '../types';
import { initialApiMonitorSearchParams } from '../types';
import { getApiMonitorMockData, normalizeApiMonitor } from '../utils';

/** 列表不足 10 条时用虚拟数据，便于一屏布局与分页预览 */
function resolveApiMonitorData(raw: Record<string, unknown>): ApiMonitorVo {
  try {
    const normalized = normalizeApiMonitor(raw);
    const list = Array.isArray(normalized.apiList) ? normalized.apiList : [];
    return list.length >= 10 ? normalized : getApiMonitorMockData();
  } catch {
    return getApiMonitorMockData();
  }
}

const emptyApi: ApiMonitorVo = {
  summary: { totalRequests: 0, successRequests: 0, failRequests: 0, avgResponseTime: 0 },
  apiList: [],
  requestTrend: [],
};

export function useApiMonitorPage() {
  const canList = usePermission(PERMISSIONS.MONITOR_API.LIST);
  const [data, setData] = useState<ApiMonitorVo>(emptyApi);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<ApiMonitorSearchParams>(initialApiMonitorSearchParams);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailRecord, setDetailRecord] = useState<ApiMonitorVo['apiList'][0] | null>(null);

  const buildQuery = (params: ApiMonitorSearchParams) => {
    const time = buildTimeRange(params.timeRange);
    return {
      apiPath: params.apiPath || undefined,
      status: params.status || undefined,
      ...time,
    };
  };

  const loadData = useCallback(
    async (paramsOverride?: ApiMonitorSearchParams) => {
      const query = buildQuery(paramsOverride ?? searchParams);
      setLoading(true);
      try {
        const res: any = await monitorApiApi.getData(query);
        if (res?.code === 200) {
          setData(resolveApiMonitorData((res.data as Record<string, unknown>) || {}));
        } else {
          message.error(res?.message || '获取接口监控数据失败');
          setData(getApiMonitorMockData());
        }
      } catch {
        message.error('加载接口监控数据失败');
        setData(getApiMonitorMockData());
      } finally {
        setLoading(false);
      }
    },
    [searchParams]
  );

  useEffect(() => {
    if (canList) loadData(initialApiMonitorSearchParams);
  }, [canList]);

  const handleSearch = () => loadData(searchParams);
  const handleReset = () => {
    setSearchParams(initialApiMonitorSearchParams);
    loadData(initialApiMonitorSearchParams);
  };

  const trendChartOption = useMemo(() => {
    const points = (data.requestTrend.length
      ? data.requestTrend
      : [{ time: '-', requestCount: 0 }]
    ).map((p) => ({ time: p.time, value: p.requestCount }));

    return buildSingleTrendOption(points, '请求数', ADMIN_PRIMARY, '次');
  }, [data.requestTrend]);

  const handleViewDetail = (record: ApiMonitorVo['apiList'][0]) => {
    setDetailRecord(record);
    setDetailOpen(true);
  };

  return {
    canList,
    data,
    loading,
    searchParams,
    setSearchParams,
    loadData,
    handleSearch,
    handleReset,
    trendChartOption,
    detailOpen,
    setDetailOpen,
    detailRecord,
    handleViewDetail,
  };
}
