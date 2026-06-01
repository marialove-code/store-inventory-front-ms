import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { monitorRedisApi } from '@/api';
import type { RedisMonitorVo } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { ADMIN_PRIMARY } from '@/constants';
import { buildSingleTrendOption } from '../../shared/chartTheme';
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

  const memoryChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(data.memoryUsageTrend, data.memoryUsage),
        '内存使用量',
        ADMIN_PRIMARY,
        'MB'
      ),
    [data]
  );

  const hitRateChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(data.hitRateTrend, data.hitRate),
        '缓存命中率',
        '#52c41a',
        '%'
      ),
    [data]
  );

  const commandQpsChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(data.commandQpsTrend, data.commandQps),
        '命令执行速率',
        '#722ed1',
        'QPS'
      ),
    [data]
  );

  return {
    canView,
    data,
    loading,
    loadData,
    memoryChartOption,
    hitRateChartOption,
    commandQpsChartOption,
  };
}
