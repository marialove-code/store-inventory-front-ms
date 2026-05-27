import { Card, Col, Row } from 'antd';
import { Line } from '@ant-design/plots';
import { SAAS_CARD_STYLE } from '@/constants';
import type { useRedisMonitorPage } from '../hooks/useRedisMonitorPage';
import styles from '../../shared/styles.module.css';

interface RedisMetricChartsProps {
  memoryChartConfig: ReturnType<typeof useRedisMonitorPage>['memoryChartConfig'];
  hitRateChartConfig: ReturnType<typeof useRedisMonitorPage>['hitRateChartConfig'];
  commandQpsChartConfig: ReturnType<typeof useRedisMonitorPage>['commandQpsChartConfig'];
}

export function RedisMetricCharts({
  memoryChartConfig,
  hitRateChartConfig,
  commandQpsChartConfig,
}: RedisMetricChartsProps) {
  return (
    <Row gutter={[16, 16]} className={styles.sectionRow}>
      <Col xs={24} lg={8}>
        <Card title="内存使用量 memoryUsage" variant="borderless" style={SAAS_CARD_STYLE} className={styles.chartCard}>
          <div className={styles.chartWrap}>
            <Line {...memoryChartConfig} />
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={8}>
        <Card title="缓存命中率 hitRate" variant="borderless" style={SAAS_CARD_STYLE} className={styles.chartCard}>
          <div className={styles.chartWrap}>
            <Line {...hitRateChartConfig} />
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={8}>
        <Card title="命令执行速率 commandQps" variant="borderless" style={SAAS_CARD_STYLE} className={styles.chartCard}>
          <div className={styles.chartWrap}>
            <Line {...commandQpsChartConfig} />
          </div>
        </Card>
      </Col>
    </Row>
  );
}
