import { Card, Col, Row, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { SAAS_CARD_STYLE } from '@/constants';
import type { BigKeyItem, RedisMonitorVo } from '@/api';
import { formatBytes } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

interface RedisDataTableProps {
  data: RedisMonitorVo;
}

export function RedisDataTable({ data }: RedisDataTableProps) {
  const summaryData = [
    { metric: 'keyTotal', label: 'Key 总数', value: data.keyTotal },
    { metric: 'expiredKeyCount', label: '过期 Key 数', value: data.expiredKeyCount },
  ];

  const summaryColumns: ColumnsType<(typeof summaryData)[0]> = [
    { title: '指标', dataIndex: 'label', key: 'label', width: 160 },
    { title: '字段', dataIndex: 'metric', key: 'metric', width: 160 },
    { title: '数值', dataIndex: 'value', key: 'value' },
  ];

  const bigKeyColumns: ColumnsType<BigKeyItem> = [
    { title: 'Key', dataIndex: 'key', key: 'key', ellipsis: true },
    { title: '类型', dataIndex: 'type', key: 'type', width: 100, render: (v) => v || '-' },
    { title: '大小', dataIndex: 'size', key: 'size', width: 120, render: (v: number) => formatBytes(v) },
    { title: 'TTL(秒)', dataIndex: 'ttl', key: 'ttl', width: 100, render: (v) => (v != null ? v : '-') },
  ];

  return (
    <Row gutter={[16, 16]} className={styles.sectionRow}>
      <Col xs={24} lg={10}>
        <Card title="Key 统计" variant="borderless" style={SAAS_CARD_STYLE}>
          <Table
            rowKey="metric"
            columns={summaryColumns}
            dataSource={summaryData}
            pagination={false}
            size="small"
          />
        </Card>
      </Col>
      <Col xs={24} lg={14}>
        <Card title="大 Key 列表 bigKeyList" variant="borderless" style={SAAS_CARD_STYLE}>
          <Table<BigKeyItem>
            rowKey="key"
            columns={bigKeyColumns}
            dataSource={data.bigKeyList}
            pagination={{ pageSize: 5, showSizeChanger: false }}
            size="small"
            locale={{ emptyText: '暂无大 Key' }}
          />
        </Card>
      </Col>
    </Row>
  );
}
