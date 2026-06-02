import { Card, Col, Row, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { BigKeyItem, RedisMonitorVo } from '@/api';
import { MONITOR_CARD_STYLE } from '../../shared/constants';
import {
  formatBigKeyTtl,
  formatPersistenceSwitch,
  getBigKeySizeHealth,
  getHealthValueColor,
} from '../utils';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import styles from '../../shared/styles.module.css';

interface RedisDataTableProps {
  data: RedisMonitorVo;
  bigKeyList: BigKeyItem[];
  bigKeyLoading: boolean;
  bigKeyPagination: {
    current: number;
    pageSize: number;
    total: number;
  };
  onBigKeyPageChange: (page: number, pageSize: number) => void;
}

export function RedisDataTable({
  data,
  bigKeyList,
  bigKeyLoading,
  bigKeyPagination,
  onBigKeyPageChange,
}: RedisDataTableProps) {
  const summaryData = [
    { metric: 'keyTotal', label: 'Key 总数', value: data.keyTotal },
    { metric: 'expiredKeyCount', label: '过期 Key 数', value: data.expiredKeyCount },
    { metric: 'rejectedConnections', label: '拒绝连接次数', value: data.rejectedConnections },
    { metric: 'expiredRate', label: 'Key 过期速率', value: data.expiredRate },
    { metric: 'evictedKeys', label: '淘汰 Key 数', value: data.evictedKeys ?? '-' },
    {
      metric: 'maxClients',
      label: '最大连接数',
      value: data.maxClients != null ? data.maxClients : '-',
    },
  ];

  const summaryColumns: ColumnsType<(typeof summaryData)[0]> = [
    { title: '指标', dataIndex: 'label', key: 'label', width: 160, align: 'left' },
    { title: '字段', dataIndex: 'metric', key: 'metric', width: 160, align: 'left' },
    {
      title: '数值',
      dataIndex: 'value',
      key: 'value',
      align: 'right',
      render: (value, record) => {
        if (record.metric === 'rejectedConnections') return `${value} 次`;
        if (record.metric === 'expiredRate') return `${Number(value).toFixed(2)} 个/分钟`;
        if (record.metric === 'maxClients' && value !== '-') return `${value} 个`;
        return value;
      },
    },
  ];

  const aofStatus = formatPersistenceSwitch(data.aofEnabled);
  const rdbStatus = formatPersistenceSwitch(data.rdbEnabled);

  const bigKeyColumns: ColumnsType<BigKeyItem> = [
    { title: 'Key', dataIndex: 'key', key: 'key', ellipsis: true, align: 'left' },
    { title: '类型', dataIndex: 'type', key: 'type', width: 100, align: 'center', render: (v) => v || '-' },
    {
      title: '规模',
      dataIndex: 'size',
      key: 'size',
      width: 100,
      align: 'right',
      render: (v: number) => {
        if (!Number.isFinite(v)) return '-';
        const health = getBigKeySizeHealth(v);
        return <span style={{ color: getHealthValueColor(health) }}>{v}</span>;
      },
    },
    {
      title: 'TTL(秒)',
      dataIndex: 'ttl',
      key: 'ttl',
      width: 100,
      align: 'right',
      render: (v?: number) => formatBigKeyTtl(v),
    },
  ];

  return (
    <Row gutter={PAGE_CARD_GUTTER} className={styles.gridRowFill}>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="Key 统计"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={`${styles.panelCard} ${styles.listPanel}`}
        >
          <div className={styles.panelTableWrap}>
            <Table
              rowKey="metric"
              columns={summaryColumns}
              dataSource={summaryData}
              pagination={false}
              size="small"
            />
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="Redis 持久化"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={`${styles.panelCard} ${styles.listPanel}`}
        >
          <div className={styles.listPanelBody}>
            <div className={styles.persistenceRow}>
              <span className={styles.persistenceLabel}>AOF 状态</span>
              {aofStatus.text === '-' ? (
                <span>-</span>
              ) : (
                <Tag color={aofStatus.tagColor}>{aofStatus.text}</Tag>
              )}
            </div>
            <div className={styles.persistenceRow}>
              <span className={styles.persistenceLabel}>RDB 状态</span>
              {rdbStatus.text === '-' ? (
                <span>-</span>
              ) : (
                <Tag color={rdbStatus.tagColor}>{rdbStatus.text}</Tag>
              )}
            </div>
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={8} className={styles.gridCol}>
        <Card
          title="大 Key 列表"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={`${styles.panelCard} ${styles.listPanel} ${styles.bigKeyPanel}`}
        >
          <div className={styles.panelTableWrap}>
            <Table<BigKeyItem>
              rowKey="key"
              columns={bigKeyColumns}
              dataSource={bigKeyList}
              loading={bigKeyLoading}
              pagination={{
                current: bigKeyPagination.current,
                pageSize: bigKeyPagination.pageSize,
                total: bigKeyPagination.total,
                showSizeChanger: false,
                showTotal: (total) => `共 ${total} 条`,
                onChange: onBigKeyPageChange,
              }}
              size="small"
              locale={{ emptyText: '暂无大 Key' }}
            />
          </div>
        </Card>
      </Col>
    </Row>
  );
}
