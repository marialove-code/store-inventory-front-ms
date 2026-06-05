import { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import useThemeStore from '@/store/useThemeStore';
import { CHART_BLUE } from '@/views/dashboard/constants';
import { getDashboardChartTheme } from '@/views/shared/chartTheme';
import type { KeeperHotItem } from '../../shared/types';

/** 畅销 TOP5 柱状图（自适应卡片宽高） */
export function useShopChartOptions(hotTop5: KeeperHotItem[]) {
  const themeMode = useThemeStore((s) => s.mode);

  const hotBarOption: EChartsOption = useMemo(() => {
    const chart = getDashboardChartTheme(themeMode);
    const axisStyle = {
      axisLine: { lineStyle: { color: chart.axisLine } },
      axisLabel: { color: chart.axisLabel, fontSize: 20, fontWeight: 'normal' },
      splitLine: { lineStyle: { color: chart.splitLine, type: 'dashed' as const } },
    };
    const sorted = [...hotTop5].sort((a, b) => b.salesQty - a.salesQty);

    return {
      color: ['#1677ff'],
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: chart.tooltipBg,
        borderColor: chart.tooltipBorder,
        textStyle: { color: chart.text, fontSize: 20, fontWeight: 'normal' },
        formatter: (params: unknown) => {
          const list = params as { name: string; data: number }[];
          const p = list[0];
          if (!p) return '';
          return `${p.name}<br/>销量 ${p.data} 件`;
        },
      },
      grid: { left: 8, right: 8, top: 32, bottom: 8, containLabel: true },
      xAxis: {
        type: 'category',
        data: sorted.map((i) => i.productName),
        axisLine: axisStyle.axisLine,
        axisLabel: {
          ...axisStyle.axisLabel,
          interval: 0,
          width: 128,
          fontSize: 20,
          fontWeight: 'normal',
          overflow: 'truncate',
        },
        axisTick: { alignWithLabel: true },
      },
      yAxis: {
        type: 'value',
        minInterval: 1,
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
            fontSize: 23,
            fontWeight: 'normal',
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
  }, [themeMode, hotTop5]);

  return { hotBarOption };
}
