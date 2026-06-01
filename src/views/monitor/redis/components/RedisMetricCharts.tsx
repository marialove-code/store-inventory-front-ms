import { Card, Col, Row } from 'antd';
import { MONITOR_CARD_STYLE } from '../../shared/constants';
import { EChartPanel } from '../../shared/components';
import type { useRedisMonitorPage } from '../hooks/useRedisMonitorPage';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface RedisMetricChartsProps {
  memoryChartOption: ReturnType<typeof useRedisMonitorPage>['memoryChartOption'];
  hitRateChartOption: ReturnType<typeof useRedisMonitorPage>['hitRateChartOption'];
  commandQpsChartOption: ReturnType<typeof useRedisMonitorPage>['commandQpsChartOption'];
}

export function RedisMetricCharts({
  memoryChartOption,
  hitRateChartOption,
  commandQpsChartOption,
}: RedisMetricChartsProps) {
  return (
    <Row gutter={PAGE_CARD_GUTTER} className={styles.gridRowFill}>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="内存使用量 memoryUsage"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={styles.panelCard}
        >
          <EChartPanel option={memoryChartOption} autoHeight />
        </Card>
      </Col>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="缓存命中率 hitRate"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={styles.panelCard}
        >
          <EChartPanel option={hitRateChartOption} autoHeight />
        </Card>
      </Col>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="命令执行速率 commandQps"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={styles.panelCard}
        >
          <EChartPanel option={commandQpsChartOption} autoHeight />
        </Card>
      </Col>
    </Row>
  );
}
