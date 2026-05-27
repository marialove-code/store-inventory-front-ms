import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { monitorRedisApi } from '@/api';
import type { RedisMonitorVo } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { ADMIN_PRIMARY } from '@/constants';
import { normalizeTrend } from '../../shared/utils';
import { normalizeRedisMonitor } from '../utils';

const emptyRedis: RedisMonitorVo = {
  redisVersion: '-',
  status: '-',
  uptime: '-',
  connectionCount: 0,
  keyTotal: 0,
  expiredKeyCount: 0,
  memoryUsage: 0,
  hitRate: 0,
  commandQps: 0,
  bigKeyList: [],
};

export function useRedisMonitorPage() {
  const canView = usePermission(PERMISSIONS.MONITOR_REDIS.VIEW);
  const [data, setData] = useState<RedisMonitorVo>(emptyRedis);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res: any = await monitorRedisApi.getInfo();
      if (res?.code === 200) {
        setData(normalizeRedisMonitor(res.data || {}));
      } else {
        message.error(res?.message || '获取 Redis 监控数据失败');
      }
    } catch {
      message.error('加载 Redis 监控数据失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (canView) loadData();
  }, [canView, loadData]);

  const memoryChartConfig = useMemo(
    () => ({
      data: normalizeTrend(data.memoryUsageTrend, data.memoryUsage).map((p) => ({
        time: p.time,
        memoryUsage: p.value,
      })),
      xField: 'time',
      yField: 'memoryUsage',
      height: 280,
      smooth: true,
      color: ADMIN_PRIMARY,
      axis: { y: { title: 'MB' } },
    }),
    [data]
  );

  const hitRateChartConfig = useMemo(
    () => ({
      data: normalizeTrend(data.hitRateTrend, data.hitRate).map((p) => ({
        time: p.time,
        hitRate: p.value,
      })),
      xField: 'time',
      yField: 'hitRate',
      height: 280,
      smooth: true,
      color: '#52c41a',
      axis: { y: { title: '%' } },
    }),
    [data]
  );

  const commandQpsChartConfig = useMemo(
    () => ({
      data: normalizeTrend(data.commandQpsTrend, data.commandQps).map((p) => ({
        time: p.time,
        commandQps: p.value,
      })),
      xField: 'time',
      yField: 'commandQps',
      height: 280,
      smooth: true,
      color: '#722ed1',
      axis: { y: { title: 'QPS' } },
    }),
    [data]
  );

  return {
    canView,
    data,
    loading,
    loadData,
    memoryChartConfig,
    hitRateChartConfig,
    commandQpsChartConfig,
  };
}
