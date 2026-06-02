import { Col, Progress, Row, Statistic, Tag } from 'antd';
import {
  CheckCircleOutlined,
  CrownOutlined,
  DatabaseOutlined,
  FieldTimeOutlined,
  FundOutlined,
  LinkOutlined,
  RiseOutlined,
  PieChartOutlined,
  SaveOutlined,
  SettingOutlined,
  TagOutlined,
} from '@ant-design/icons';
import type { RedisMonitorVo } from '@/api';
import { MonitorStatCard } from '../../shared/components';
import { formatMb, formatPercent, statusTagColor } from '../../shared/utils';
import {
  formatFragmentationRatio,
  formatLastSaveTime,
  formatRedisRole,
  formatRunMode,
  formatRedisStatus,
  getHealthTagColor,
  getHealthValueColor,
  getMemFragmentationHealth,
  getMemFragmentationHealthLabel,
} from '../utils';
import { PAGE_CARD_GUTTER_STAT_ROW } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface RedisInfoCardsProps {
  data: RedisMonitorVo;
}

/** 第一行 5 列：flex 等分 */
const STAT_COL_ROW1 = { xs: 24, sm: 12, flex: '1 1 0' } as const;
/** 第二行 6 列 */
const STAT_COL_ROW2 = { xs: 24, sm: 12, lg: 4 } as const;

export function RedisInfoCards({ data }: RedisInfoCardsProps) {
  const hasMaxMemory = data.maxMemory > 0;
  const memoryPercent = Math.min(100, Math.max(0, data.memoryUsageRate));
  const fragmentationHealth = getMemFragmentationHealth(data.memFragmentationRatio);
  const fragmentationLabel = getMemFragmentationHealthLabel(data.memFragmentationRatio);
  const fragmentationDisplay = formatFragmentationRatio(data.memFragmentationRatio);

  return (
    <>
      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={styles.gridRow}>
        <Col {...STAT_COL_ROW1} className={styles.gridCol}>
          <MonitorStatCard title="Redis 版本" icon={<TagOutlined className={styles.statIcon} />}>
            <Statistic value={data.redisVersion} />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW1} className={styles.gridCol}>
          <MonitorStatCard
            title="运行状态"
            icon={<CheckCircleOutlined className={`${styles.statIcon} ${styles.statIconSuccess}`} />}
          >
            <Statistic
              value={data.status}
              formatter={() => (
                <Tag color={statusTagColor(data.status)}>{formatRedisStatus(data.status)}</Tag>
              )}
            />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW1} className={styles.gridCol}>
          <MonitorStatCard title="运行时长" icon={<FieldTimeOutlined className={styles.statIcon} />}>
            <Statistic value={data.uptime} />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW1} className={styles.gridCol}>
          <MonitorStatCard title="连接数" icon={<LinkOutlined className={styles.statIcon} />}>
            <Statistic value={data.connectionCount} suffix="个" />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW1} className={styles.gridCol}>
          <MonitorStatCard title="运行模式" icon={<SettingOutlined className={styles.statIcon} />}>
            <Statistic value={formatRunMode(data.runMode)} />
          </MonitorStatCard>
        </Col>
      </Row>

      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={`${styles.gridRow} ${styles.statRow2}`}>
        <Col {...STAT_COL_ROW2} className={styles.gridCol}>
          <MonitorStatCard title="最大内存 maxmemory" icon={<DatabaseOutlined className={styles.statIcon} />}>
            <Statistic
              value={hasMaxMemory ? data.maxMemory : '未配置'}
              precision={hasMaxMemory ? 2 : undefined}
              suffix={hasMaxMemory ? 'MB' : undefined}
            />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW2} className={styles.gridCol}>
          <MonitorStatCard
            title="内存使用率"
            icon={<FundOutlined className={styles.statIcon} />}
            inner
            extra={
              <>
                {hasMaxMemory && (
                  <Progress
                    percent={memoryPercent}
                    strokeColor="#1E5EFF"
                    showInfo={false}
                    size="small"
                  />
                )}
                <div>
                  {hasMaxMemory
                    ? `${formatMb(data.memoryUsage)} / ${formatMb(data.maxMemory)}`
                    : formatMb(data.memoryUsage)}
                </div>
              </>
            }
          >
            <Statistic
              value={hasMaxMemory ? data.memoryUsageRate : '-'}
              precision={hasMaxMemory ? 1 : undefined}
              formatter={(v) => (hasMaxMemory ? formatPercent(Number(v), 1) : '-')}
            />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW2} className={styles.gridCol}>
          <MonitorStatCard title="Redis 角色" icon={<CrownOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.role}
              formatter={() => (
                <Tag color={data.role?.toLowerCase() === 'master' ? 'processing' : 'default'}>
                  {formatRedisRole(data.role)}
                </Tag>
              )}
            />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW2} className={styles.gridCol}>
          <MonitorStatCard title="内存碎片率" icon={<PieChartOutlined className={styles.statIcon} />}>
            <Statistic
              value={fragmentationDisplay}
              formatter={() => (
                <div className={styles.statValueWithStatus}>
                  <span
                    style={
                      fragmentationHealth
                        ? { color: getHealthValueColor(fragmentationHealth) }
                        : undefined
                    }
                  >
                    {fragmentationDisplay}
                  </span>
                  {fragmentationLabel && (
                    <Tag color={getHealthTagColor(fragmentationHealth)}>{fragmentationLabel}</Tag>
                  )}
                </div>
              )}
            />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW2} className={styles.gridCol}>
          <MonitorStatCard title="缓存命中率" icon={<RiseOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.hitRate}
              precision={1}
              formatter={(v) => formatPercent(Number(v), 1)}
            />
          </MonitorStatCard>
        </Col>
        <Col {...STAT_COL_ROW2} className={styles.gridCol}>
          <MonitorStatCard title="最近持久化时间" icon={<SaveOutlined className={styles.statIcon} />}>
            <Statistic
              value={formatLastSaveTime(data.lastSaveTime)}
              formatter={(v) => (
                <span className={styles.statValueEllipsis} title={String(v ?? '')}>
                  {v}
                </span>
              )}
            />
          </MonitorStatCard>
        </Col>
      </Row>
    </>
  );
}
