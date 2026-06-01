import { useMemo } from 'react';
import { Col, Row, Statistic, Tag } from 'antd';
import {
  ApartmentOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  CloudServerOutlined,
  CodeOutlined,
  CoffeeOutlined,
  DatabaseOutlined,
  FieldTimeOutlined,
  GlobalOutlined,
  HddOutlined,
  HourglassOutlined,
  RiseOutlined,
  SyncOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import type { ServerMonitorVo } from '@/api';
import { MonitorStatCard } from '../../shared/components';
import { formatMb, statusTagColor } from '../../shared/utils';
import { computeServerDerivedMetrics } from '../utils';
import { PAGE_CARD_GUTTER_STAT_ROW } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface ServerInfoCardsProps {
  data: ServerMonitorVo;
}

export function ServerInfoCards({ data }: ServerInfoCardsProps) {
  const derived = useMemo(() => computeServerDerivedMetrics(data), [data]);

  return (
    <>
      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={styles.gridRow}>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="服务名称 serviceName" icon={<CloudServerOutlined className={styles.statIcon} />}>
            <Statistic value={data.serviceName} />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard
            title="运行状态 status"
            icon={<CheckCircleOutlined className={`${styles.statIcon} ${styles.statIconSuccess}`} />}
          >
            <Statistic
              value={data.status}
              formatter={() => <Tag color={statusTagColor(data.status)}>{data.status}</Tag>}
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="JVM 版本 jvmVersion" icon={<CoffeeOutlined className={styles.statIcon} />}>
            <Statistic value={data.jvmVersion} />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="JDK 版本 jdkVersion" icon={<CodeOutlined className={styles.statIcon} />}>
            <Statistic value={data.jdkVersion} />
          </MonitorStatCard>
        </Col>
      </Row>

      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={styles.gridRow}>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="当前线程数" icon={<ApartmentOutlined className={styles.statIcon} />}>
            <Statistic value={derived.threadCount} suffix="个" />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="峰值线程数" icon={<RiseOutlined className={styles.statIcon} />}>
            <Statistic value={derived.peakThreadCount} suffix="个" />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="JVM 启动时间" icon={<CalendarOutlined className={styles.statIcon} />}>
            <Statistic value={derived.jvmStartTime} valueStyle={{ fontSize: 14 }} />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="服务运行时长" icon={<FieldTimeOutlined className={styles.statIcon} />}>
            <Statistic value={derived.serviceUptime} />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="Young GC 次数" icon={<SyncOutlined className={styles.statIcon} />}>
            <Statistic value={derived.youngGcCount} suffix="次" />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard
            title="Full GC 次数"
            icon={<WarningOutlined className={`${styles.statIcon} ${styles.statIconWarning}`} />}
          >
            <Statistic
              value={derived.fullGcCount}
              suffix="次"
              valueStyle={{ color: '#fa8c16' }}
            />
          </MonitorStatCard>
        </Col>
      </Row>

      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={styles.gridRow}>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="GC 总耗时" icon={<HourglassOutlined className={styles.statIcon} />}>
            <Statistic value={derived.gcTotalTimeMs} suffix="ms" />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="系统总内存" icon={<DatabaseOutlined className={styles.statIcon} />}>
            <Statistic value={derived.systemTotalMemoryMb} precision={2} suffix="MB" />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="可用内存" icon={<HddOutlined className={styles.statIcon} />}>
            <Statistic
              value={derived.systemAvailableMemoryMb}
              precision={2}
              formatter={(v) => formatMb(Number(v))}
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard
            title="服务器 IP"
            icon={<GlobalOutlined className={styles.statIcon} />}
            inner
            extra={`操作系统：${derived.osInfo}`}
          >
            <Statistic value={derived.serverIp} />
          </MonitorStatCard>
        </Col>
      </Row>
    </>
  );
}
