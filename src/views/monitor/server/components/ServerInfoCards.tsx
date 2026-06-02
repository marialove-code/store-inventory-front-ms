import { Col, Row, Statistic, Tag } from 'antd';
import {
  ApartmentOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  CloudServerOutlined,
  CodeOutlined,
  CoffeeOutlined,
  DatabaseOutlined,
  DesktopOutlined,
  FieldTimeOutlined,
  HddOutlined,
  HourglassOutlined,
  PieChartOutlined,
  RiseOutlined,
  SafetyCertificateOutlined,
  SyncOutlined,
  ThunderboltOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import type { ServerMonitorVo } from '@/api';
import { MonitorStatCard } from '../../shared/components';
import { formatMb, formatPercent, statusTagColor } from '../../shared/utils';
import { formatGcStatus, formatServerDisplayTime } from '../utils';
import { PAGE_CARD_GUTTER_STAT_ROW } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface ServerInfoCardsProps {
  data: ServerMonitorVo;
}

export function ServerInfoCards({ data }: ServerInfoCardsProps) {
  const gcStatus = data.gcStatus ?? '';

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
          <MonitorStatCard title="当前线程数 threadCount" icon={<ApartmentOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.threadCount}
              formatter={() =>
                data.threadCount != null ? `${data.threadCount} 个` : '-'
              }
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="峰值线程数 peakThreadCount" icon={<RiseOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.peakThreadCount}
              formatter={() =>
                data.peakThreadCount != null ? `${data.peakThreadCount} 个` : '-'
              }
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="JVM 启动时间 jvmStartTime" icon={<CalendarOutlined className={styles.statIcon} />}>
            <Statistic
              value={formatServerDisplayTime(data.jvmStartTime)}
              valueStyle={{ fontSize: 14 }}
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="服务运行时长 serviceUptime" icon={<FieldTimeOutlined className={styles.statIcon} />}>
            <Statistic value={data.serviceUptime ?? '-'} />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard title="Young GC 次数 youngGcCount" icon={<SyncOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.youngGcCount}
              formatter={() =>
                data.youngGcCount != null ? `${data.youngGcCount} 次` : '-'
              }
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={4} className={styles.gridCol}>
          <MonitorStatCard
            title="Full GC 次数 fullGcCount"
            icon={<WarningOutlined className={`${styles.statIcon} ${styles.statIconWarning}`} />}
          >
            <Statistic
              value={data.fullGcCount}
              suffix={data.fullGcCount != null ? '次' : undefined}
              formatter={() =>
                data.fullGcCount != null ? String(data.fullGcCount) : '-'
              }
              valueStyle={data.fullGcCount != null ? { color: '#fa8c16' } : undefined}
            />
          </MonitorStatCard>
        </Col>
      </Row>

      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={styles.gridRow}>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="GC 总耗时 gcTotalTimeMs" icon={<HourglassOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.gcTotalTimeMs}
              formatter={() =>
                data.gcTotalTimeMs != null ? `${data.gcTotalTimeMs} ms` : '-'
              }
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard
            title="系统总内存 systemTotalMemoryMb"
            icon={<DatabaseOutlined className={styles.statIcon} />}
          >
            <Statistic
              value={data.systemTotalMemoryMb}
              formatter={() =>
                data.systemTotalMemoryMb != null
                  ? formatMb(data.systemTotalMemoryMb)
                  : '-'
              }
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard
            title="可用内存 systemAvailableMemoryMb"
            icon={<HddOutlined className={styles.statIcon} />}
          >
            <Statistic
              value={data.systemAvailableMemoryMb}
              formatter={() =>
                data.systemAvailableMemoryMb != null
                  ? formatMb(data.systemAvailableMemoryMb)
                  : '-'
              }
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard
            title="主机名称 hostName"
            icon={<DesktopOutlined className={styles.statIcon} />}
            inner
            extra={`系统版本：${data.osVersion ?? '-'}`}
          >
            <Statistic value={data.hostName ?? '-'} />
          </MonitorStatCard>
        </Col>
      </Row>

      <Row gutter={PAGE_CARD_GUTTER_STAT_ROW} className={styles.gridRow}>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="CPU 核心数 cpuCores" icon={<ThunderboltOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.cpuCores}
              formatter={() => (data.cpuCores != null ? `${data.cpuCores} 核` : '-')}
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="最大堆内存 maxHeapMemory" icon={<DatabaseOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.maxHeapMemory}
              formatter={() =>
                data.maxHeapMemory != null ? formatMb(data.maxHeapMemory) : '-'
              }
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard title="Heap 使用率 heapUsageRate" icon={<PieChartOutlined className={styles.statIcon} />}>
            <Statistic
              value={data.heapUsageRate}
              formatter={() =>
                data.heapUsageRate != null ? formatPercent(data.heapUsageRate, 1) : '-'
              }
            />
          </MonitorStatCard>
        </Col>
        <Col xs={24} sm={12} lg={6} className={styles.gridCol}>
          <MonitorStatCard
            title="GC 状态 gcStatus"
            icon={<SafetyCertificateOutlined className={`${styles.statIcon} ${styles.statIconSuccess}`} />}
          >
            <Statistic
              value={gcStatus}
              formatter={() =>
                gcStatus ? (
                  <Tag color={statusTagColor(gcStatus)}>{formatGcStatus(gcStatus)}</Tag>
                ) : (
                  '-'
                )
              }
            />
          </MonitorStatCard>
        </Col>
      </Row>
    </>
  );
}
