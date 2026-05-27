import { Card, Col, Row, Statistic, Tag } from 'antd';
import { SAAS_CARD_STYLE } from '@/constants';
import type { RedisMonitorVo } from '@/api';
import { statusTagColor } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

interface RedisInfoCardsProps {
  data: RedisMonitorVo;
}

export function RedisInfoCards({ data }: RedisInfoCardsProps) {
  return (
    <Row gutter={[16, 16]} className={styles.sectionRow}>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="Redis 版本" value={data.redisVersion} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic
            title="运行状态"
            value={data.status}
            formatter={() => <Tag color={statusTagColor(data.status)}>{data.status}</Tag>}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="运行时长" value={data.uptime} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="连接数" value={data.connectionCount} suffix="个" />
        </Card>
      </Col>
    </Row>
  );
}
