import { Card } from 'antd';
import { Line } from '@ant-design/plots';
import { SAAS_CARD_STYLE } from '@/constants';
import type { useApiMonitorPage } from '../hooks/useApiMonitorPage';
import styles from '../../shared/styles.module.css';

interface ApiTrendChartProps {
  trendChartConfig: ReturnType<typeof useApiMonitorPage>['trendChartConfig'];
}

export function ApiTrendChart({ trendChartConfig }: ApiTrendChartProps) {
  return (
    <Card
      title="请求量趋势（按时间统计请求数）"
      variant="borderless"
      style={SAAS_CARD_STYLE}
      className={styles.sectionRow}
    >
      <div className={styles.chartWrap}>
        <Line {...trendChartConfig} />
      </div>
    </Card>
  );
}
