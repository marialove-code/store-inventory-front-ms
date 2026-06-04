import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import type { EChartsOption } from 'echarts';
import { dashboardApi } from '@/api';
import type { DashboardPeriod } from '@/api/types/dashboard';
import useThemeStore from '@/store/useThemeStore';
import { getDashboardChartTheme } from '@/views/shared/chartTheme';
import {
  CHART_BLUE,
  CHART_BLUE_PALETTE,
  type SalesTrendPeriod,
} from '../constants';
import { mockAiInsight } from '../mockData';
import {
  buildTodoList,
  monitorToOpsOverview,
  normalizeDashboardIndex,
  statsToStatCards,
} from '../normalize';
import type {
  CategoryStockItem,
  DashboardStatItem,
  DashboardTodoItem,
  HotProductItem,
  OpsOverviewItem,
  SalesTrendPoint,
} from '../types';

function apiMessage(res: { message?: string; msg?: string } | null | undefined) {
  return res?.message ?? res?.msg;
}

export function useDashboardPage() {
  const [salesPeriod, setSalesPeriod] = useState<SalesTrendPeriod>('7d');
  const [loading, setLoading] = useState(false);
  const [statCards, setStatCards] = useState<DashboardStatItem[]>([]);
  const [salesTrendData, setSalesTrendData] = useState<SalesTrendPoint[]>([]);
  const [categoryStock, setCategoryStock] = useState<CategoryStockItem[]>([]);
  const [hotProducts, setHotProducts] = useState<HotProductItem[]>([]);
  const [opsOverview, setOpsOverview] = useState<OpsOverviewItem[]>([]);
  const [todoList, setTodoList] = useState<DashboardTodoItem[]>(() => buildTodoList());
  const themeMode = useThemeStore((s) => s.mode);

  const loadDashboard = useCallback(async (period: DashboardPeriod) => {
    setLoading(true);
    try {
      const res = await dashboardApi.getIndex({ period });
      if (res?.code === 200 && res.data) {
        const data = normalizeDashboardIndex(res.data);
        setStatCards(statsToStatCards(data.stats));
        setSalesTrendData(data.salesTrend);
        setHotProducts(data.hotTop5);
        setCategoryStock(data.categoryRatio);
        setOpsOverview(monitorToOpsOverview(data.monitor));
        setTodoList(buildTodoList(data.stats.warnStockCount));
      } else {
        message.error(apiMessage(res) || '获取工作台数据失败');
      }
    } catch {
      message.error('加载工作台数据失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard(salesPeriod);
  }, [salesPeriod, loadDashboard]);

  const salesTrendOption: EChartsOption = useMemo(() => {
    const chart = getDashboardChartTheme(themeMode);
    const axisStyle = {
      axisLine: { lineStyle: { color: chart.axisLine } },
      axisLabel: { color: chart.axisLabel, fontSize: 11 },
      splitLine: { lineStyle: { color: chart.splitLine, type: 'dashed' as const } },
    };
    const dates = salesTrendData.map((d) => d.date);
    const amounts = salesTrendData.map((d) => d.amount);
    const labelInterval = salesPeriod === '7d' ? 0 : salesPeriod === '30d' ? 4 : 8;

    return {
      color: [CHART_BLUE],
      tooltip: {
        trigger: 'axis',
        backgroundColor: chart.tooltipBg,
        borderColor: chart.tooltipBorder,
        borderWidth: 1,
        padding: [10, 14],
        textStyle: { color: chart.text, fontSize: 12 },
        formatter: (params: unknown) => {
          const list = params as { axisValue: string; data: number }[];
          const p = list[0];
          if (!p) return '';
          return `<div style="font-weight:600;margin-bottom:4px">${p.axisValue}</div>销售额：<span style="color:#1E5EFF;font-weight:600">¥${Number(p.data).toLocaleString()}</span>`;
        },
      },
      grid: { left: 44, right: 8, top: 8, bottom: 20, containLabel: false },
      xAxis: {
        type: 'category',
        data: dates,
        boundaryGap: false,
        axisLine: axisStyle.axisLine,
        axisLabel: { ...axisStyle.axisLabel, interval: labelInterval },
        axisTick: { show: false },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisLabel: {
          ...axisStyle.axisLabel,
          formatter: (v: number) => (v >= 10000 ? `${(v / 10000).toFixed(1)}万` : `${v}`),
        },
        splitLine: axisStyle.splitLine,
      },
      series: [
        {
          name: '销售额',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: salesPeriod === '7d' ? 6 : 0,
          showSymbol: salesPeriod === '7d',
          lineStyle: { width: 2, color: CHART_BLUE },
          itemStyle: { color: CHART_BLUE, borderColor: chart.itemBorder, borderWidth: 2 },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(30, 94, 255, 0.22)' },
                { offset: 1, color: 'rgba(30, 94, 255, 0.02)' },
              ],
            },
          },
          data: amounts,
        },
      ],
    };
  }, [salesPeriod, salesTrendData, themeMode]);

  const categoryPieOption: EChartsOption = useMemo(() => {
    const chart = getDashboardChartTheme(themeMode);
    const total = categoryStock.reduce((s, c) => s + c.value, 0);
    return {
      color: CHART_BLUE_PALETTE,
      tooltip: {
        trigger: 'item',
        formatter: '{b}：{d}%',
      },
      legend: {
        orient: 'vertical',
        right: 4,
        top: 'middle',
        itemWidth: 8,
        itemHeight: 8,
        itemGap: 10,
        textStyle: { color: chart.muted, fontSize: 12 },
        formatter: (name: string) => {
          const item = categoryStock.find((c) => c.categoryName === name);
          if (!item || total <= 0) return name;
          const pct = ((item.value / total) * 100).toFixed(1);
          return `${name}  ${pct}%`;
        },
      },
      series: [
        {
          type: 'pie',
          radius: ['52%', '76%'],
          center: ['36%', '50%'],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: chart.pieBorder, borderWidth: 2 },
          label: { show: false },
          emphasis: {
            label: { show: true, fontSize: 12, fontWeight: 600, color: chart.text },
          },
          data: categoryStock.map((item) => ({
            name: item.categoryName,
            value: item.value,
          })),
        },
      ],
    };
  }, [themeMode, categoryStock]);

  const hotBarOption: EChartsOption = useMemo(() => {
    const chart = getDashboardChartTheme(themeMode);
    const axisStyle = {
      axisLine: { lineStyle: { color: chart.axisLine } },
      axisLabel: { color: chart.axisLabel, fontSize: 11 },
      splitLine: { lineStyle: { color: chart.splitLine, type: 'dashed' as const } },
    };
    const sorted = [...hotProducts].sort((a, b) => b.salesQty - a.salesQty);
    return {
      color: [CHART_BLUE],
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: chart.tooltipBg,
        borderColor: chart.tooltipBorder,
        textStyle: { color: chart.text, fontSize: 12 },
        formatter: (params: unknown) => {
          const list = params as { name: string; data: number }[];
          const p = list[0];
          if (!p) return '';
          return `${p.name}<br/>销量 <b>${p.data}</b> 件`;
        },
      },
      grid: { left: 4, right: 4, top: 24, bottom: 4, containLabel: true },
      xAxis: {
        type: 'category',
        data: sorted.map((i) => i.goodsName),
        axisLine: axisStyle.axisLine,
        axisLabel: {
          ...axisStyle.axisLabel,
          interval: 0,
          width: 72,
          overflow: 'truncate',
        },
        axisTick: { alignWithLabel: true },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisLabel: axisStyle.axisLabel,
        splitLine: axisStyle.splitLine,
      },
      series: [
        {
          type: 'bar',
          data: sorted.map((i) => i.salesQty),
          barMaxWidth: 48,
          label: {
            show: true,
            position: 'top',
            color: chart.text,
            fontSize: 12,
            fontWeight: 600,
            formatter: '{c}',
          },
          itemStyle: {
            borderRadius: [4, 4, 0, 0],
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: CHART_BLUE },
                { offset: 1, color: '#8EBFFF' },
              ],
            },
          },
        },
      ],
    };
  }, [themeMode, hotProducts]);

  return {
    loading,
    statCards,
    aiInsight: mockAiInsight,
    todoList,
    opsOverview,
    salesTrendOption,
    salesPeriod,
    setSalesPeriod,
    categoryPieOption,
    hotBarOption,
  };
}
