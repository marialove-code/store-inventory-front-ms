import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { monitorServerApi } from '@/api';
import type { ServerMonitorVo } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { ADMIN_PRIMARY } from '@/constants';
import { normalizeTrend } from '../../shared/utils';
import { normalizeServerMonitor } from '../utils';

const emptyServer: ServerMonitorVo = {
  serviceName: '-',
  status: '-',
  jvmVersion: '-',
  jdkVersion: '-',
  heapUsed: 0,
  nonHeapUsed: 0,
  gcCount: 0,
  cpuUsage: 0,
  loadAverage: 0,
  diskUsage: 0,
};

export function useServerMonitorPage() {
  const canView = usePermission(PERMISSIONS.MONITOR_SERVER.VIEW);
  const [data, setData] = useState<ServerMonitorVo>(emptyServer);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res: any = await monitorServerApi.getInfo();
      if (res?.code === 200) {
        setData(normalizeServerMonitor(res.data || {}));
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

  const heapChartConfig = useMemo(
    () => ({
      data: normalizeTrend(data.heapUsedTrend, data.heapUsed).map((p) => ({
        time: p.time,
        heapUsed: p.value,
      })),
      xField: 'time',
      yField: 'heapUsed',
      height: 280,
      smooth: true,
      color: ADMIN_PRIMARY,
      axis: { y: { title: 'MB' } },
    }),
    [data]
  );

  const nonHeapChartConfig = useMemo(
    () => ({
      data: normalizeTrend(data.nonHeapUsedTrend, data.nonHeapUsed).map((p) => ({
        time: p.time,
        nonHeapUsed: p.value,
      })),
      xField: 'time',
      yField: 'nonHeapUsed',
      height: 280,
      smooth: true,
      color: '#13c2c2',
      axis: { y: { title: 'MB' } },
    }),
    [data]
  );

  const gcChartConfig = useMemo(
    () => ({
      data: normalizeTrend(data.gcCountTrend, data.gcCount).map((p) => ({
        time: p.time,
        gcCount: p.value,
      })),
      xField: 'time',
      yField: 'gcCount',
      height: 280,
      smooth: true,
      color: '#fa8c16',
      axis: { y: { title: '次' } },
    }),
    [data]
  );

  return {
    canView,
    data,
    loading,
    loadData,
    heapChartConfig,
    nonHeapChartConfig,
    gcChartConfig,
  };
}
