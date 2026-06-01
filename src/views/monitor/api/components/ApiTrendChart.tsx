import { Card } from 'antd';
import { MONITOR_CARD_STYLE } from '../../shared/constants';
import { EChartPanel } from '../../shared/components';
import type { useApiMonitorPage } from '../hooks/useApiMonitorPage';
import styles from '../../shared/styles.module.css';

interface ApiTrendChartProps {
  trendChartOption: ReturnType<typeof useApiMonitorPage>['trendChartOption'];
}

export function ApiTrendChart({ trendChartOption }: ApiTrendChartProps) {
  return (
    <Card
      title="请求量趋势（按时间统计请求数）"
      variant="borderless"
      style={MONITOR_CARD_STYLE}
      className={styles.panelCard}
    >
      <EChartPanel option={trendChartOption} autoHeight />
    </Card>
  );
}
