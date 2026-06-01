import { useMemo } from 'react';
import { Col, Progress, Row, Statistic } from 'antd';
import {
  ApiOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  FieldTimeOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import type { ApiMonitorSummary, ApiRequestTrendPoint } from '@/api';
import { MonitorStatCard } from '../../shared/components';
import { formatMs, formatPercent } from '../../shared/utils';
import { computeApiSuccessRate, computeApiTps } from '../utils';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface ApiSummaryCardsProps {
  summary: ApiMonitorSummary;
  requestTrend: ApiRequestTrendPoint[];
}

export function ApiSummaryCards({ summary, requestTrend }: ApiSummaryCardsProps) {
  const successRate = useMemo(() => computeApiSuccessRate(summary), [summary]);
  const tps = useMemo(() => computeApiTps(summary, requestTrend), [summary, requestTrend]);

  return (
    <Row gutter={PAGE_CARD_GUTTER} className={styles.gridRow}>
      <Col xs={24} sm={12} md={8} lg={4} className={styles.gridCol}>
        <MonitorStatCard title="总请求数" icon={<ApiOutlined className={styles.statIcon} />}>
          <Statistic value={summary.totalRequests} />
        </MonitorStatCard>
      </Col>
      <Col xs={24} sm={12} md={8} lg={4} className={styles.gridCol}>
        <MonitorStatCard
          title="成功请求"
          icon={<CheckCircleOutlined className={`${styles.statIcon} ${styles.statIconSuccess}`} />}
        >
          <Statistic value={summary.successRequests} valueStyle={{ color: '#52c41a' }} />
        </MonitorStatCard>
      </Col>
      <Col xs={24} sm={12} md={8} lg={4} className={styles.gridCol}>
        <MonitorStatCard
          title="失败请求"
          icon={<CloseCircleOutlined className={`${styles.statIcon} ${styles.statIconDanger}`} />}
        >
          <Statistic value={summary.failRequests} valueStyle={{ color: '#ff4d4f' }} />
        </MonitorStatCard>
      </Col>
      <Col xs={24} sm={12} md={8} lg={4} className={styles.gridCol}>
        <MonitorStatCard title="平均响应" icon={<FieldTimeOutlined className={styles.statIcon} />}>
          <Statistic
            value={summary.avgResponseTime}
            formatter={(v) => formatMs(Number(v))}
          />
        </MonitorStatCard>
      </Col>
      <Col xs={24} sm={12} md={8} lg={4} className={styles.gridCol}>
        <MonitorStatCard
          title="接口成功率"
          icon={<SafetyCertificateOutlined className={`${styles.statIcon} ${styles.statIconSuccess}`} />}
          inner
          extra={
            <Progress
              percent={Math.min(100, Math.max(0, successRate))}
              strokeColor="#52c41a"
              showInfo={false}
              size="small"
            />
          }
        >
          <Statistic
            value={successRate}
            precision={2}
            formatter={(v) => formatPercent(Number(v))}
            valueStyle={{ color: '#52c41a' }}
          />
        </MonitorStatCard>
      </Col>
      <Col xs={24} sm={12} md={8} lg={4} className={styles.gridCol}>
        <MonitorStatCard title="TPS（每秒事务数）" icon={<ThunderboltOutlined className={styles.statIcon} />}>
          <Statistic value={tps} precision={2} suffix="次/秒" />
        </MonitorStatCard>
      </Col>
    </Row>
  );
}
