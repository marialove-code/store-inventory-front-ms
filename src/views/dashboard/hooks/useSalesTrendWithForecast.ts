import { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import type { AiSalesForecastPoint } from '@/api/types/ai';
import type { SalesTrendPoint } from '../types';

interface ForecastOptions {
  actualTrend: SalesTrendPoint[];
  forecast: AiSalesForecastPoint[];
}

/** 在销售趋势 option 上追加 AI 预测虚线 */
export function useSalesTrendWithForecast(
  baseOption: EChartsOption,
  { actualTrend, forecast }: ForecastOptions,
): EChartsOption {
  return useMemo(() => {
    if (!forecast.length) {
      return baseOption;
    }
    const actualDates = actualTrend.map((d) => d.date);
    const forecastDates = forecast.map((d) => d.date);
    const allDates = [...actualDates, ...forecastDates];
    const actualAmounts = actualTrend.map((d) => d.amount);
    const forecastAmounts: (number | null)[] = [
      ...actualDates.map(() => null),
      ...forecast.map((d) => d.amount),
    ];
    const actualSeriesData: (number | null)[] = [
      ...actualAmounts,
      ...forecastDates.map(() => null),
    ];

    const baseSeries = Array.isArray(baseOption.series) ? baseOption.series[0] : undefined;
    const baseSeriesObj =
      baseSeries && typeof baseSeries === 'object' ? (baseSeries as Record<string, unknown>) : {};

    return {
      ...baseOption,
      legend: {
        data: ['销售额', 'AI预测'],
        top: 0,
        right: 8,
        textStyle: { fontSize: 11, color: '#6b7280' },
      },
      xAxis: {
        ...(baseOption.xAxis as object),
        data: allDates,
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(255,255,255,0.98)',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: [10, 14],
        textStyle: { color: '#374151', fontSize: 12 },
        formatter: (params: unknown) => {
          const list = params as { axisValue: string; data: number | null; seriesName: string }[];
          const lines = list
            .filter((p) => p.data != null)
            .map((p) => {
              const label = p.seriesName === 'AI预测' ? 'AI预测' : '销售额';
              return `${label}：<span style="color:#1E5EFF;font-weight:600">¥${Number(p.data).toLocaleString()}</span>`;
            });
          const axis = list[0]?.axisValue ?? '';
          return `<div style="font-weight:600;margin-bottom:4px">${axis}</div>${lines.join('<br/>')}`;
        },
      },
      series: [
        {
          ...baseSeriesObj,
          name: '销售额',
          data: actualSeriesData,
        },
        {
          name: 'AI预测',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { width: 2, type: 'dashed', color: '#8b5cf6' },
          itemStyle: { color: '#8b5cf6', borderColor: '#fff', borderWidth: 2 },
          data: forecastAmounts,
        },
      ],
    } as EChartsOption;
  }, [baseOption, actualTrend, forecast]);
}
