import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';

interface EChartPanelProps {
  option: EChartsOption;
  height?: number;
}

export function EChartPanel({ option, height = 300 }: EChartPanelProps) {
  return (
    <ReactECharts
      option={option}
      style={{ height, width: '100%' }}
      opts={{ renderer: 'canvas' }}
      notMerge
      lazyUpdate
    />
  );
}
