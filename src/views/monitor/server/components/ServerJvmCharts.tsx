import { Card, Col, Row } from 'antd';
import { Line } from '@ant-design/plots';
import { SAAS_CARD_STYLE } from '@/constants';
import type { useServerMonitorPage } from '../hooks/useServerMonitorPage';
import styles from '../../shared/styles.module.css';

interface ServerJvmChartsProps {
  heapChartConfig: ReturnType<typeof useServerMonitorPage>['heapChartConfig'];
  nonHeapChartConfig: ReturnType<typeof useServerMonitorPage>['nonHeapChartConfig'];
  gcChartConfig: ReturnType<typeof useServerMonitorPage>['gcChartConfig'];
}

export function ServerJvmCharts({ heapChartConfig, nonHeapChartConfig, gcChartConfig }: ServerJvmChartsProps) {
  return (
    <Row gutter={[16, 16]} className={styles.sectionRow}>
      <Col xs={24} lg={8}>
        <Card title="堆内存使用 heapUsed" variant="borderless" style={SAAS_CARD_STYLE} className={styles.chartCard}>
          <div className={styles.chartWrap}>
            <Line {...heapChartConfig} />
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={8}>
        <Card title="非堆内存使用 nonHeapUsed" variant="borderless" style={SAAS_CARD_STYLE} className={styles.chartCard}>
          <div className={styles.chartWrap}>
            <Line {...nonHeapChartConfig} />
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={8}>
        <Card title="GC 次数 gcCount" variant="borderless" style={SAAS_CARD_STYLE} className={styles.chartCard}>
          <div className={styles.chartWrap}>
            <Line {...gcChartConfig} />
          </div>
        </Card>
      </Col>
    </Row>
  );
}
