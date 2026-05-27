import { Card, Col, Row, Statistic, Tag } from 'antd';
import { SAAS_CARD_STYLE } from '@/constants';
import type { ServerMonitorVo } from '@/api';
import { statusTagColor } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

interface ServerInfoCardsProps {
  data: ServerMonitorVo;
}

export function ServerInfoCards({ data }: ServerInfoCardsProps) {
  return (
    <Row gutter={[16, 16]} className={styles.sectionRow}>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="服务名称 serviceName" value={data.serviceName} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic
            title="运行状态 status"
            value={data.status}
            formatter={() => <Tag color={statusTagColor(data.status)}>{data.status}</Tag>}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="JVM 版本 jvmVersion" value={data.jvmVersion} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="JDK 版本 jdkVersion" value={data.jdkVersion} />
        </Card>
      </Col>
    </Row>
  );
}
