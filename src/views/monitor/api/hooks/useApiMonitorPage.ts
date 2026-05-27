import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { monitorApiApi } from '@/api';
import type { ApiMonitorVo } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { ADMIN_PRIMARY } from '@/constants';
import { buildTimeRange } from '../../shared/utils';
import type { ApiMonitorSearchParams } from '../types';
import { initialApiMonitorSearchParams } from '../types';
import { normalizeApiMonitor } from '../utils';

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
          setData(normalizeApiMonitor(res.data || {}));
        } else {
          message.error(res?.message || '获取接口监控数据失败');
        }
      } catch {
        message.error('加载接口监控数据失败');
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

  const trendChartConfig = useMemo(
    () => ({
      data: data.requestTrend.length
        ? data.requestTrend
        : [{ time: '-', requestCount: 0 }],
      xField: 'time',
      yField: 'requestCount',
      height: 300,
      smooth: true,
      color: ADMIN_PRIMARY,
      point: { size: 3 },
      axis: { y: { title: '请求数' } },
    }),
    [data.requestTrend]
  );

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
    trendChartConfig,
    detailOpen,
    setDetailOpen,
    detailRecord,
    handleViewDetail,
  };
}
