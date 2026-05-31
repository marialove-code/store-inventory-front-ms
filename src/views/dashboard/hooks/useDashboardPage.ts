import { useMemo, useState } from 'react';
import type { EChartsOption } from 'echarts';
import {
  CHART_BLUE,
  CHART_BLUE_PALETTE,
  type SalesTrendPeriod,
} from '../constants';
import {
  mockAiInsight,
  mockCategoryStock,
  mockHotProductsTop5,
  mockSalesTrend30d,
  mockSalesTrend7d,
  mockSalesTrend90d,
  mockOpsOverview,
  mockStatCards,
  mockTodoItems,
} from '../mockData';

const axisStyle = {
  axisLine: { lineStyle: { color: '#e5e7eb' } },
  axisLabel: { color: '#6b7280', fontSize: 11 },
  splitLine: { lineStyle: { color: '#f0f2f5', type: 'dashed' as const } },
};

const trendDataMap: Record<SalesTrendPeriod, typeof mockSalesTrend7d> = {
  '7d': mockSalesTrend7d,
  '30d': mockSalesTrend30d,
  '90d': mockSalesTrend90d,
};

export function useDashboardPage() {
  const [salesPeriod, setSalesPeriod] = useState<SalesTrendPeriod>('7d');

  const salesTrendData = trendDataMap[salesPeriod];

  const salesTrendOption: EChartsOption = useMemo(() => {
    const dates = salesTrendData.map((d) => d.date);
    const amounts = salesTrendData.map((d) => d.amount);
    const labelInterval = salesPeriod === '7d' ? 0 : salesPeriod === '30d' ? 4 : 8;

    return {
      color: [CHART_BLUE],
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(255,255,255,0.98)',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: [10, 14],
        textStyle: { color: '#374151', fontSize: 12 },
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
          itemStyle: { color: CHART_BLUE, borderColor: '#fff', borderWidth: 2 },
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
  }, [salesPeriod, salesTrendData]);

  const categoryPieOption: EChartsOption = useMemo(
    () => ({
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
        textStyle: { color: '#6b7280', fontSize: 12 },
        formatter: (name: string) => {
          const item = mockCategoryStock.find((c) => c.categoryName === name);
          if (!item) return name;
          const total = mockCategoryStock.reduce((s, c) => s + c.value, 0);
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
          itemStyle: { borderColor: '#fff', borderWidth: 2 },
          label: { show: false },
          emphasis: {
            label: { show: true, fontSize: 12, fontWeight: 600 },
          },
          data: mockCategoryStock.map((item) => ({
            name: item.categoryName,
            value: item.value,
          })),
        },
      ],
    }),
    []
  );

  const hotBarOption: EChartsOption = useMemo(() => {
    const sorted = [...mockHotProductsTop5].sort((a, b) => b.salesQty - a.salesQty);
    return {
      color: [CHART_BLUE],
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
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
          color: '#6b7280',
          fontSize: 11,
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
            color: '#374151',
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
  }, []);

  return {
    statCards: mockStatCards,
    aiInsight: mockAiInsight,
    todoList: mockTodoItems,
    opsOverview: mockOpsOverview,
    salesTrendOption,
    salesPeriod,
    setSalesPeriod,
    categoryPieOption,
    hotBarOption,
  };
}
