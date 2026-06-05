import { useCallback, useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { message } from 'antd';
import { shopDashboardApi } from '@/api';
import { normalizeDashboardOverview } from '../normalize';
import type { KeeperHotItem, KeeperProduct, KeeperTodayStats } from '../../shared/types';

const emptyTodayStats: KeeperTodayStats = {
  revenue: 0,
  orderCount: 0,
  totalQty: 0,
};

export function useHomePage(enabled = true) {
  const [loading, setLoading] = useState(false);
  const [selectedYear, setSelectedYear] = useState(dayjs().year());
  const [todayStats, setTodayStats] = useState<KeeperTodayStats>(emptyTodayStats);
  const [todayProfit, setTodayProfit] = useState(0);
  const [monthRevenue, setMonthRevenue] = useState(0);
  const [quarterRevenue, setQuarterRevenue] = useState(0);
  const [yearRevenue, setYearRevenue] = useState(0);
  const [hotTop5, setHotTop5] = useState<KeeperHotItem[]>([]);
  const [warnProducts, setWarnProducts] = useState<KeeperProduct[]>([]);

  const yearOptions = useMemo(() => {
    const current = dayjs().year();
    return [current, current - 1, current - 2];
  }, []);

  const loadOverview = useCallback(async (year: number) => {
    setLoading(true);
    try {
      const res: any = await shopDashboardApi.getOverview({ year });
      if (res?.code === 200) {
        const data = normalizeDashboardOverview(res.data);
        setTodayStats(data.todayStats);
        setTodayProfit(data.todayProfit);
        setMonthRevenue(data.monthRevenue);
        setQuarterRevenue(data.quarterRevenue);
        setYearRevenue(data.yearRevenue);
        setHotTop5(data.hotTop5);
        setWarnProducts(data.warnProducts);
      } else {
        message.error(res?.message || '加载门店看板失败');
      }
    } catch {
      message.error('加载门店看板失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    void loadOverview(selectedYear);
  }, [enabled, selectedYear, loadOverview]);

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
  };

  return {
    loading,
    todayStats,
    todayProfit,
    monthRevenue,
    quarterRevenue,
    yearRevenue,
    selectedYear,
    yearOptions,
    setSelectedYear: handleYearChange,
    hotTop5,
    warnProducts,
    refresh: () => loadOverview(selectedYear),
  };
}
