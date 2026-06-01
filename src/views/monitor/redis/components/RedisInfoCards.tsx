import { useMemo } from 'react';
import { Col, Progress, Row, Statistic, Tag } from 'antd';
import {
  CheckCircleOutlined,
  ClusterOutlined,
  CrownOutlined,
  DatabaseOutlined,
  FieldTimeOutlined,
  FundOutlined,
  KeyOutlined,
  LinkOutlined,
  StopOutlined,
  TagOutlined,
} from '@ant-design/icons';
import type { RedisMonitorVo } from '@/api';
import { MonitorStatCard } from '../../shared/components';
import { formatMb, formatPercent, statusTagColor } from '../../shared/utils';
import { computeRedisDerivedMetrics } from '../utils';
import { PAGE_CARD_GUTTER_STAT_ROW } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface RedisInfoCardsProps {
  data: RedisMonitorVo;
}

export function RedisInfoCards({ data }: RedisInfoCardsProps) {
  const derived = useMemo(() => computeRedisDerivedMetrics(data), [data]);

  return (
    <>
      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={styles.gridRow}>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="Redis 版本" icon={<TagOutlined className={styles.statIcon} />}>
            <Statistic value={data.redisVersion} />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard
            title="运行状态"
            icon={<CheckCircleOutlined className={`${styles.statIcon} ${styles.statIconSuccess}`} />}
          >
            <Statistic
              value={data.status}
              formatter={() => <Tag color={statusTagColor(data.status)}>{data.status}</Tag>}
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="运行时长" icon={<FieldTimeOutlined className={styles.statIcon} />}>
            <Statistic value={data.uptime} />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="连接数" icon={<LinkOutlined className={styles.statIcon} />}>
            <Statistic value={data.connectionCount} suffix="个" />
          </MonitorStatCard>
        </Col>
      </Row>

      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={styles.gridRow}>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="最大内存 maxmemory" icon={<DatabaseOutlined className={styles.statIcon} />}>
            <Statistic value={derived.maxMemoryMb} precision={2} suffix="MB" />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard
            title="内存使用率"
            icon={<FundOutlined className={styles.statIcon} />}
            inner
            extra={
              <>
                <Progress
                  percent={Math.min(100, Math.max(0, derived.memoryUsagePercent))}
                  strokeColor="#1E5EFF"
                  showInfo={false}
                  size="small"
                />
                <div>
                  {formatMb(data.memoryUsage)} / {formatMb(derived.maxMemoryMb)}
                </div>
              </>
            }
          >
            <Statistic
              value={derived.memoryUsagePercent}
              precision={1}
              formatter={(v) => formatPercent(Number(v), 1)}
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="Redis 角色" icon={<CrownOutlined className={styles.statIcon} />}>
            <Statistic
              value={derived.role}
              formatter={() => (
                <Tag color={derived.role === 'Master' ? 'processing' : 'default'}>{derived.role}</Tag>
              )}
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="数据库数量" icon={<ClusterOutlined className={styles.statIcon} />}>
            <Statistic value={`db0 ~ db${derived.dbCount - 1}`} />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard
            title="拒绝连接次数"
            icon={<StopOutlined className={`${styles.statIcon} ${styles.statIconDanger}`} />}
          >
            <Statistic value={derived.rejectedConnections} suffix="次" />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="Key 过期速率" icon={<KeyOutlined className={styles.statIcon} />}>
            <Statistic
              value={derived.expireRatePerMin}
              precision={2}
              suffix="个/分钟"
            />
          </MonitorStatCard>
        </Col>
      </Row>
    </>
  );
}
