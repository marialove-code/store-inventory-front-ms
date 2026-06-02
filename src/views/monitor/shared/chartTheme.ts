import type { EChartsOption } from 'echarts';
import { ADMIN_PRIMARY } from '@/constants';

/** ECharts 公共坐标轴样式 */
export const axisStyle = {
  axisLine: { lineStyle: { color: '#e5e7eb' } },
  axisLabel: { color: '#6b7280', fontSize: 11 },
  splitLine: { lineStyle: { color: '#f0f2f5', type: 'dashed' as const } },
};

/** 公共 tooltip 基础配置 */
export const baseTooltip = {
  trigger: 'axis' as const,
  backgroundColor: 'rgba(255,255,255,0.98)',
  borderColor: '#e5e7eb',
  borderWidth: 1,
  padding: [10, 14] as [number, number],
  textStyle: { color: '#374151', fontSize: 12 },
};

/** 折线图公共 grid（containLabel 使绘图区撑满卡片内容区） */
export const lineGrid = { left: 8, right: 12, top: 28, bottom: 8, containLabel: true };

/** 构建平滑折线 series */
export function buildLineSeries(
  name: string,
  data: number[],
  color: string,
  yAxisIndex = 0
): EChartsOption['series'] {
  return {
    name,
    type: 'line',
    smooth: true,
    symbol: 'circle',
    symbolSize: 5,
    yAxisIndex,
    lineStyle: { width: 2, color },
    itemStyle: { color, borderColor: '#fff', borderWidth: 2 },
    data,
  };
}

/** 带面积渐变的折线 */
export function buildAreaLineSeries(
  name: string,
  data: number[],
  color: string = ADMIN_PRIMARY,
  yAxisIndex = 0
): EChartsOption['series'] {
  return {
    name,
    type: 'line',
    smooth: true,
    symbol: 'circle',
    symbolSize: 5,
    yAxisIndex,
    lineStyle: { width: 2, color },
    itemStyle: { color, borderColor: '#fff', borderWidth: 2 },
    areaStyle: {
      color: {
        type: 'linear',
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [
          { offset: 0, color: `${color}38` },
          { offset: 1, color: `${color}05` },
        ],
      },
    },
    data,
  };
}

/** 单指标趋势图 */
export function buildSingleTrendOption(
  trend: { time: string; value: number }[],
  seriesName: string,
  color: string,
  yAxisName: string,
  valueFormatter?: (v: number) => string,
  yAxisDigits?: number
): EChartsOption {
  const times = trend.map((p) => p.time);
  const values = trend.map((p) => p.value);
  const formatAxisValue =
    yAxisDigits != null ? (v: number) => Number(v).toFixed(yAxisDigits) : undefined;

  return {
    color: [color],
    tooltip: {
      ...baseTooltip,
      formatter: (params: unknown) => {
        const list = params as { axisValue: string; data: number }[];
        const p = list[0];
        if (!p) return '';
        const val = valueFormatter ? valueFormatter(p.data) : formatAxisValue ? formatAxisValue(p.data) : String(p.data);
        return `<div style="font-weight:600;margin-bottom:4px">${p.axisValue}</div>${seriesName}：<span style="color:${color};font-weight:600">${val}</span>`;
      },
    },
    grid: lineGrid,
    xAxis: {
      type: 'category',
      data: times,
      boundaryGap: false,
      axisLine: axisStyle.axisLine,
      axisLabel: axisStyle.axisLabel,
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      name: yAxisName,
      nameTextStyle: { color: '#9ca3af', fontSize: 11 },
      axisLine: { show: false },
      axisLabel: {
        ...axisStyle.axisLabel,
        formatter: formatAxisValue,
      },
      splitLine: axisStyle.splitLine,
    },
    series: [buildAreaLineSeries(seriesName, values, color)],
  };
}
