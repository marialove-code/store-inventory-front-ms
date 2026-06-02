import { useMemo } from 'react';
import { Col, Progress, Row, Statistic } from 'antd';
import {
  ApiOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  FieldTimeOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import type { ApiMonitorSummary, ApiPerfItem, ApiRequestTrendPoint } from '@/api';
import { API_STATUS_COLORS } from '../../shared/constants';
import { MonitorStatCard } from '../../shared/components';
import { formatMs, formatPercent } from '../../shared/utils';
import {
  computeApiSuccessRate,
  computeApiTps,
  countErrorApis,
  findSlowestApi,
  getAvgTimeTextColor,
} from '../utils';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface ApiSummaryCardsProps {
  summary: ApiMonitorSummary;
  requestTrend: ApiRequestTrendPoint[];
  apiList: ApiPerfItem[];
}

/** 大屏每行 4 张：lg=6 */
const STAT_COL = { xs: 24, sm: 12, lg: 6 } as const;

export function ApiSummaryCards({ summary, requestTrend, apiList }: ApiSummaryCardsProps) {
  const list = Array.isArray(apiList) ? apiList : [];
  const successRate = useMemo(() => computeApiSuccessRate(summary), [summary]);
  const tps = useMemo(() => computeApiTps(summary, requestTrend), [summary, requestTrend]);
  const errorApiCount = useMemo(() => countErrorApis(list), [list]);
  const slowestApi = useMemo(() => findSlowestApi(list), [list]);

  return (
    <div className={styles.apiStatsRows}>
      <Row gutter={PAGE_CARD_GUTTER} className={styles.gridRow}>
        <Col {...STAT_COL} className={styles.gridCol}>
          <MonitorStatCard title="总请求数" icon={<ApiOutlined className={styles.statIcon} />}>
            <Statistic value={summary.totalRequests} />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL} className={styles.gridCol}>
          <MonitorStatCard
            title="成功请求"
            icon={<CheckCircleOutlined className={`${styles.statIcon} ${styles.statIconSuccess}`} />}
          >
            <Statistic value={summary.successRequests} valueStyle={{ color: '#52c41a' }} />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL} className={styles.gridCol}>
          <MonitorStatCard
            title="失败请求"
            icon={<CloseCircleOutlined className={`${styles.statIcon} ${styles.statIconDanger}`} />}
          >
            <Statistic value={summary.failRequests} valueStyle={{ color: '#ff4d4f' }} />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL} className={styles.gridCol}>
          <MonitorStatCard title="平均响应" icon={<FieldTimeOutlined className={styles.statIcon} />}>
            <Statistic
              value={summary.avgResponseTime}
              formatter={(v) => formatMs(Number(v))}
            />
          </MonitorStatCard>
        </Col>
      </Row>

      <Row gutter={PAGE_CARD_GUTTER} className={styles.gridRow}>
        <Col {...STAT_COL} className={styles.gridCol}>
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
        <Col {...STAT_COL} className={styles.gridCol}>
          <MonitorStatCard title="TPS（每秒事务数）" icon={<ThunderboltOutlined className={styles.statIcon} />}>
            <Statistic value={tps} precision={2} suffix="次/秒" />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL} className={styles.gridCol}>
          <MonitorStatCard
            title="异常接口数"
            icon={<WarningOutlined className={`${styles.statIcon} ${styles.statIconDanger}`} />}
          >
            <Statistic value={errorApiCount} suffix="个" valueStyle={{ color: API_STATUS_COLORS.ERROR }} />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL} className={styles.gridCol}>
          <MonitorStatCard
            title="最慢接口"
            icon={<FieldTimeOutlined className={styles.statIcon} />}
            inner
            extra={
              slowestApi ? (
                <span style={{ color: getAvgTimeTextColor(slowestApi.avgTime) }}>
                  平均耗时 {formatMs(slowestApi.avgTime)}
                </span>
              ) : (
                '-'
              )
            }
          >
            <Statistic
              value={slowestApi?.apiPath ?? '-'}
              formatter={(v) => (
                <span className={styles.statValueEllipsis} title={String(v ?? '')}>
                  {v}
                </span>
              )}
              valueStyle={{ fontSize: 14 }}
            />
          </MonitorStatCard>
        </Col>
      </Row>
    </div>
  );
}
