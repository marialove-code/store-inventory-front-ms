import { Card, Col, Progress, Row, Statistic } from 'antd';
import { SAAS_CARD_STYLE } from '@/constants';
import type { ServerMonitorVo } from '@/api';
import styles from '../../shared/styles.module.css';

interface ServerSystemInfoProps {
  data: ServerMonitorVo;
}

export function ServerSystemInfo({ data }: ServerSystemInfoProps) {
  return (
    <Row gutter={[16, 16]} className={styles.sectionRow}>
      <Col xs={24} md={8}>
        <Card title="CPU 使用率 cpuUsage" variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic value={data.cpuUsage} precision={1} suffix="%" />
          <Progress percent={Math.min(100, Math.max(0, data.cpuUsage))} strokeColor="#1E5EFF" showInfo={false} />
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card title="系统负载 loadAverage" variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic value={data.loadAverage} precision={2} />
          <div style={{ marginTop: 8, color: '#6b7280', fontSize: 13 }}>1 分钟平均负载</div>
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card title="磁盘使用 diskUsage" variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic value={data.diskUsage} precision={1} suffix="%" />
          <Progress percent={Math.min(100, Math.max(0, data.diskUsage))} strokeColor="#52c41a" showInfo={false} />
        </Card>
      </Col>
    </Row>
  );
}
