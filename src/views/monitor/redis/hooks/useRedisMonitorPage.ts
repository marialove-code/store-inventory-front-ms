import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { message } from 'antd';
import { monitorRedisApi } from '@/api';
import type { BigKeyItem, RedisMonitorVo, RedisTrendVo } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS, ADMIN_PRIMARY } from '@/constants';
import { buildSingleTrendOption } from '../../shared/chartTheme';
import { normalizeTrend, formatMb, formatPercent } from '../../shared/utils';
import { normalizeBigKeyPage, normalizeRedisMonitor, normalizeRedisTrend } from '../utils';

const emptyRedis: RedisMonitorVo = {
  redisVersion: '-',
  status: '-',
  uptime: '-',
  role: '-',
  connectionCount: 0,
  memoryUsage: 0,
  maxMemory: 0,
  memoryUsageRate: 0,
  databaseCount: 0,
  keyTotal: 0,
  expiredKeyCount: 0,
  expiredRate: 0,
  hitRate: 0,
  commandQps: 0,
  rejectedConnections: 0,
};

const emptyTrend: RedisTrendVo = {
  memoryUsageTrend: [],
  hitRateTrend: [],
  commandQpsTrend: [],
};

export function useRedisMonitorPage() {
  const canView = usePermission(PERMISSIONS.MONITOR_REDIS.VIEW);
  const [data, setData] = useState<RedisMonitorVo>(emptyRedis);
  const [trend, setTrend] = useState<RedisTrendVo>(emptyTrend);
  const [bigKeyList, setBigKeyList] = useState<BigKeyItem[]>([]);
  const [bigKeyPagination, setBigKeyPagination] = useState({
    current: 1,
    pageSize: 5,
    total: 0,
  });
  const [loading, setLoading] = useState(false);
  const [bigKeyLoading, setBigKeyLoading] = useState(false);
  const bigKeyPaginationRef = useRef(bigKeyPagination);

  bigKeyPaginationRef.current = bigKeyPagination;

  const loadBigKeys = useCallback(async (page: number, size: number) => {
    setBigKeyLoading(true);
    try {
      const res = await monitorRedisApi.getBigKeyPage({ page, size });
      if (res?.code === 200) {
        const pageData = normalizeBigKeyPage((res.data || {}) as Record<string, unknown>);
        setBigKeyList(pageData.records);
        setBigKeyPagination({
          current: pageData.current || page,
          pageSize: pageData.size || size,
          total: pageData.total,
        });
      } else {
        message.error(res?.message || '获取大 Key 列表失败');
      }
    } catch {
      message.error('加载大 Key 列表失败');
    } finally {
      setBigKeyLoading(false);
    }
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const { current, pageSize } = bigKeyPaginationRef.current;
      const [infoRes, trendRes] = await Promise.all([
        monitorRedisApi.getInfo(),
        monitorRedisApi.getTrend(),
      ]);

      if (infoRes?.code === 200) {
        setData(normalizeRedisMonitor((infoRes.data || {}) as Record<string, unknown>));
      } else {
        message.error(infoRes?.message || '获取 Redis 基础指标失败');
      }

      if (trendRes?.code === 200) {
        setTrend(normalizeRedisTrend((trendRes.data || {}) as Record<string, unknown>));
      } else {
        message.error(trendRes?.message || '获取 Redis 趋势数据失败');
      }

      await loadBigKeys(current, pageSize);
    } catch {
      message.error('加载 Redis 监控数据失败');
    } finally {
      setLoading(false);
    }
  }, [loadBigKeys]);

  const handleBigKeyPageChange = useCallback(
    (page: number, pageSize: number) => {
      loadBigKeys(page, pageSize);
    },
    [loadBigKeys]
  );

  useEffect(() => {
    if (canView) loadData();
  }, [canView, loadData]);

  const memoryChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(trend.memoryUsageTrend, data.memoryUsage),
        '内存使用量',
        ADMIN_PRIMARY,
        'MB',
        (v) => formatMb(v),
        2
      ),
    [trend.memoryUsageTrend, data.memoryUsage]
  );

  const hitRateChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(trend.hitRateTrend, data.hitRate),
        '缓存命中率',
        '#52c41a',
        '%',
        (v) => formatPercent(v),
        2
      ),
    [trend.hitRateTrend, data.hitRate]
  );

  const commandQpsChartOption = useMemo(
    () =>
      buildSingleTrendOption(
        normalizeTrend(trend.commandQpsTrend, data.commandQps),
        '命令执行速率',
        '#722ed1',
        'QPS'
      ),
    [trend.commandQpsTrend, data.commandQps]
  );

  return {
    canView,
    data,
    loading,
    loadData,
    bigKeyList,
    bigKeyLoading,
    bigKeyPagination,
    handleBigKeyPageChange,
    memoryChartOption,
    hitRateChartOption,
    commandQpsChartOption,
  };
}
