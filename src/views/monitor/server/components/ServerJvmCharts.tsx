import { Card, Col, Row } from 'antd';
import { MONITOR_CARD_STYLE } from '../../shared/constants';
import { EChartPanel } from '../../shared/components';
import type { useServerMonitorPage } from '../hooks/useServerMonitorPage';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface ServerJvmChartsProps {
  heapChartOption: ReturnType<typeof useServerMonitorPage>['heapChartOption'];
  nonHeapChartOption: ReturnType<typeof useServerMonitorPage>['nonHeapChartOption'];
  gcChartOption: ReturnType<typeof useServerMonitorPage>['gcChartOption'];
}

export function ServerJvmCharts({
  heapChartOption,
  nonHeapChartOption,
  gcChartOption,
}: ServerJvmChartsProps) {
  return (
    <Row gutter={PAGE_CARD_GUTTER} className={styles.gridRowFill}>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="堆内存使用 heapUsed"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={styles.panelCard}
        >
          <EChartPanel option={heapChartOption} autoHeight />
        </Card>
      </Col>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="非堆内存使用 nonHeapUsed"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={styles.panelCard}
        >
          <EChartPanel option={nonHeapChartOption} autoHeight />
        </Card>
      </Col>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="GC 次数 gcCount"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={styles.panelCard}
        >
          <EChartPanel option={gcChartOption} autoHeight />
        </Card>
      </Col>
    </Row>
  );
}
