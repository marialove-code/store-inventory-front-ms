import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import styles from '../styles.module.css';

interface EChartPanelProps {
  option: EChartsOption;
  /** 固定高度（px），与 autoHeight 二选一 */
  height?: number;
  /** 撑满父容器剩余高度 */
  autoHeight?: boolean;
}

export function EChartPanel({ option, height = 300, autoHeight }: EChartPanelProps) {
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
