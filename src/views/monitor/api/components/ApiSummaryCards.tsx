import { Card, Col, Row, Statistic } from 'antd';
import { SAAS_CARD_STYLE } from '@/constants';
import type { ApiMonitorSummary } from '@/api';
import { formatMs } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

interface ApiSummaryCardsProps {
  summary: ApiMonitorSummary;
}

export function ApiSummaryCards({ summary }: ApiSummaryCardsProps) {
  return (
    <Row gutter={[16, 16]} className={styles.summaryRow}>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="总请求数 totalRequests" value={summary.totalRequests} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="成功请求 successRequests" value={summary.successRequests} valueStyle={{ color: '#52c41a' }} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic title="失败请求 failRequests" value={summary.failRequests} valueStyle={{ color: '#ff4d4f' }} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
          <Statistic
            title="平均响应 avgResponseTime"
            value={summary.avgResponseTime}
            formatter={(v) => formatMs(Number(v))}
          />
        </Card>
      </Col>
    </Row>
  );
}
