import { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { CHART_BLUE, CHART_BLUE_PALETTE } from '../constants';
import {
  mockCategoryStock,
  mockHotProductsTop10,
  mockSalesTrend7d,
  mockStatCards,
  mockTodoList,
} from '../mockData';

const axisStyle = {
  axisLine: { lineStyle: { color: '#e5e7eb' } },
  axisLabel: { color: '#6b7280', fontSize: 11 },
  splitLine: { lineStyle: { color: '#f0f2f5', type: 'dashed' as const } },
};

export function useDashboardPage() {
  const statCards = mockStatCards;
  const todoList = mockTodoList;

  const salesTrendOption: EChartsOption = useMemo(() => {
    const dates = mockSalesTrend7d.map((d) => d.date);
    const amounts = mockSalesTrend7d.map((d) => d.amount);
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
          const list = params as { axisValue: string; data: number; seriesName: string }[];
          const p = list[0];
          if (!p) return '';
          return `<div style="font-weight:600;margin-bottom:4px">${p.axisValue}</div>销售额：<span style="color:#1E5EFF;font-weight:600">¥${Number(p.data).toLocaleString()}</span>`;
        },
      },
      grid: { left: 56, right: 20, top: 32, bottom: 32 },
      xAxis: {
        type: 'category',
        data: dates,
        boundaryGap: false,
        axisLine: axisStyle.axisLine,
        axisLabel: axisStyle.axisLabel,
        axisTick: { show: false },
      },
      yAxis: {
        type: 'value',
        name: '金额（元）',
        nameTextStyle: { color: '#9ca3af', fontSize: 11, padding: [0, 0, 0, 8] },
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
          symbolSize: 7,
          lineStyle: { width: 2.5, color: CHART_BLUE },
          itemStyle: { color: CHART_BLUE, borderColor: '#fff', borderWidth: 2 },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(30, 94, 255, 0.35)' },
                { offset: 1, color: 'rgba(30, 94, 255, 0.04)' },
              ],
            },
          },
          data: amounts,
        },
      ],
    };
  }, []);

  const categoryPieOption: EChartsOption = useMemo(
    () => ({
      color: CHART_BLUE_PALETTE,
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(255,255,255,0.98)',
        borderColor: '#e5e7eb',
        formatter: '{b}<br/>库存占比：{d}%',
      },
      legend: {
        orient: 'vertical',
        right: 4,
        top: 'middle',
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { color: '#6b7280', fontSize: 11 },
      },
      series: [
        {
          name: '库存占比',
          type: 'pie',
          radius: ['46%', '70%'],
          center: ['38%', '50%'],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: '#fff', borderWidth: 2 },
          label: { show: false },
          emphasis: {
            label: { show: true, fontSize: 12, color: '#374151' },
            itemStyle: { shadowBlur: 10, shadowColor: 'rgba(30, 94, 255, 0.15)' },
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

  /** 竖向柱状图，销量从高到低（左→右） */
  const hotBarOption: EChartsOption = useMemo(() => {
    const sorted = [...mockHotProductsTop10].sort((a, b) => b.salesQty - a.salesQty);
    const names = sorted.map((i) => i.goodsName);
    const values = sorted.map((i) => i.salesQty);
    return {
      color: [CHART_BLUE],
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(30, 94, 255, 0.08)' } },
        formatter: (params: unknown) => {
          const list = params as { name: string; data: number }[];
          const p = list[0];
          if (!p) return '';
          return `${p.name}<br/>销量：<b style="color:#1E5EFF">${p.data} 件</b>`;
        },
      },
      grid: { left: 48, right: 16, top: 24, bottom: 56 },
      xAxis: {
        type: 'category',
        data: names,
        axisLine: axisStyle.axisLine,
        axisLabel: {
          color: '#6b7280',
          fontSize: 10,
          interval: 0,
          rotate: 28,
          width: 72,
          overflow: 'truncate',
        },
        axisTick: { alignWithLabel: true },
      },
      yAxis: {
        type: 'value',
        name: '销量（件）',
        nameTextStyle: { color: '#9ca3af', fontSize: 11 },
        axisLine: { show: false },
        axisLabel: axisStyle.axisLabel,
        splitLine: axisStyle.splitLine,
      },
      series: [
        {
          type: 'bar',
          data: values,
          barMaxWidth: 28,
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
    statCards,
    todoList,
    salesTrendOption,
    categoryPieOption,
    hotBarOption,
  };
}
