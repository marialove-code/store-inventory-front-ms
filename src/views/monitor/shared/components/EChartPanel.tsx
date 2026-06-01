import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import styles from '../styles.module.css';

interface EChartPanelProps {
  option: EChartsOption;
  height?: number;
  autoHeight?: boolean;
}

export function EChartPanel({ option, height = 280, autoHeight }: EChartPanelProps) {
  if (autoHeight) {
    return (
      <div className={styles.chartAutoWrap}>
        <ReactECharts
          option={option}
          style={{ height: '100%', width: '100%' }}
          opts={{ renderer: 'canvas' }}
          notMerge
          lazyUpdate
          autoResize
        />
      </div>
    );
  }

  return (
    <ReactECharts
      option={option}
      style={{ height, width: '100%' }}
      opts={{ renderer: 'canvas' }}
      notMerge
      lazyUpdate
      autoResize
    />
  );
}
