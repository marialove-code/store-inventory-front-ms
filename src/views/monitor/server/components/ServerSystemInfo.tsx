import { Card, Col, Progress, Row, Statistic, Typography } from 'antd';
import { MONITOR_CARD_STYLE, MONITOR_STAT_CARD_BODY } from '../../shared/constants';
import type { ServerMonitorVo } from '@/api';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

const { Text } = Typography;

interface ServerSystemInfoProps {
  data: ServerMonitorVo;
}

const opsCardProps = {
  variant: 'borderless' as const,
  style: MONITOR_CARD_STYLE,
  className: styles.opsCard,
  styles: { body: MONITOR_STAT_CARD_BODY },
};

export function ServerSystemInfo({ data }: ServerSystemInfoProps) {
  return (
    <Row gutter={PAGE_CARD_GUTTER} className={styles.gridRowFill}>
      <Col xs={24} md={8} className={styles.gridCol}>
        <Card {...opsCardProps}>
          <div className={styles.opsHead}>
            <Text className={styles.opsTitle}>CPU 使用率 cpuUsage</Text>
          </div>
          <div className={styles.opsMetric}>
            <div className={styles.opsMetricValue}>
              <Statistic value={data.cpuUsage} precision={2} suffix="%" />
            </div>
            <Progress percent={Math.min(100, Math.max(0, data.cpuUsage))} strokeColor="#1E5EFF" showInfo={false} />
          </div>
        </Card>
      </Col>
      <Col xs={24} md={8} className={styles.gridCol}>
        <Card {...opsCardProps}>
          <div className={styles.opsHead}>
            <Text className={styles.opsTitle}>系统负载 loadAverage</Text>
          </div>
          <div className={styles.opsMetric}>
            <div className={styles.opsMetricValue}>
              <Statistic value={data.loadAverage} precision={2} />
            </div>
            <Text className={styles.opsMetricHint}>1 分钟平均负载</Text>
          </div>
        </Card>
      </Col>
      <Col xs={24} md={8} className={styles.gridCol}>
        <Card {...opsCardProps}>
          <div className={styles.opsHead}>
            <Text className={styles.opsTitle}>磁盘使用 diskUsage</Text>
          </div>
          <div className={styles.opsMetric}>
            <div className={styles.opsMetricValue}>
              <Statistic value={data.diskUsage} precision={2} suffix="%" />
            </div>
            <Progress percent={Math.min(100, Math.max(0, data.diskUsage))} strokeColor="#52c41a" showInfo={false} />
          </div>
        </Card>
      </Col>
    </Row>
  );
}
