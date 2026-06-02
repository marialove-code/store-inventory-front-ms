import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { monitorServerApi } from '@/api';
import type { Result, ServerMonitorVo } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { ADMIN_PRIMARY } from '@/constants';
import { buildSingleTrendOption } from '../../shared/chartTheme';
import { normalizeTrend, formatMb } from '../../shared/utils';
import { normalizeServerMonitor } from '../utils';

const emptyServer: ServerMonitorVo = {
  serviceName: '-',
  status: '-',
  jvmVersion: '-',
  jdkVersion: '-',
  heapUsed: 0,
  nonHeapUsed: 0,
  gcCount: 0,
  heapUsedTrend: [],
  nonHeapUsedTrend: [],
  gcCountTrend: [],
  cpuUsage: 0,
  loadAverage: 0,
  diskUsage: 0,
};

function toPayload(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  return {};
}

export function useServerMonitorPage() {
  const canView = usePermission(PERMISSIONS.MONITOR_SERVER.VIEW);
  const [data, setData] = useState<ServerMonitorVo>(emptyServer);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = (await monitorServerApi.getInfo()) as Result<ServerMonitorVo>;
      if (res?.code === 200) {
        setData(normalizeServerMonitor(toPayload(res.data)));
      } else {
        message.error(res?.message || '获取服务监控数据失败');
      }
    } catch {
      message.error('加载服务监控数据失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (canView) loadData();
  }, [canView, loadData]);

  const heapChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(data.heapUsedTrend, data.heapUsed),
        '堆内存使用',
        ADMIN_PRIMARY,
        'MB',
        (v) => formatMb(v),
        2
      ),
    [data.heapUsed, data.heapUsedTrend]
  );

  const nonHeapChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(data.nonHeapUsedTrend, data.nonHeapUsed),
        '非堆内存使用',
        '#13c2c2',
        'MB',
        (v) => formatMb(v),
        2
      ),
    [data.nonHeapUsed, data.nonHeapUsedTrend]
  );

  const gcChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(data.gcCountTrend, data.gcCount),
        'GC 次数',
        '#fa8c16',
        '次'
      ),
    [data.gcCount, data.gcCountTrend]
  );

  return {
    canView,
    data,
    loading,
    loadData,
    heapChartOption,
    nonHeapChartOption,
    gcChartOption,
  };
}
