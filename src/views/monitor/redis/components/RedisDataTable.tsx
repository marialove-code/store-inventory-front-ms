import { Card, Col, Row, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { BigKeyItem, RedisMonitorVo } from '@/api';
import { MONITOR_CARD_STYLE } from '../../shared/constants';
import { formatBytes } from '../../shared/utils';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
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
    { title: '指标', dataIndex: 'label', key: 'label', width: 160, align: 'left' },
    { title: '字段', dataIndex: 'metric', key: 'metric', width: 160, align: 'left' },
    { title: '数值', dataIndex: 'value', key: 'value', align: 'right' },
  ];

  const bigKeyColumns: ColumnsType<BigKeyItem> = [
    { title: 'Key', dataIndex: 'key', key: 'key', ellipsis: true, align: 'left' },
    { title: '类型', dataIndex: 'type', key: 'type', width: 100, align: 'center', render: (v) => v || '-' },
    { title: '大小', dataIndex: 'size', key: 'size', width: 120, align: 'right', render: (v: number) => formatBytes(v) },
    { title: 'TTL(秒)', dataIndex: 'ttl', key: 'ttl', width: 100, align: 'right', render: (v) => (v != null ? v : '-') },
  ];

  return (
    <Row gutter={PAGE_CARD_GUTTER} className={styles.gridRowFill}>
      <Col xs={24} lg={12} className={styles.gridCol}>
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
      <Col xs={24} lg={12} className={styles.gridCol}>
        <Card
          title="大 Key 列表 bigKeyList"
          variant="borderless"
          style={MONITOR_CARD_STYLE}
          className={`${styles.panelCard} ${styles.listPanel}`}
        >
          <div className={styles.panelTableWrap}>
            <Table<BigKeyItem>
              rowKey="key"
              columns={bigKeyColumns}
              dataSource={data.bigKeyList}
              pagination={{ pageSize: 5, showSizeChanger: false }}
              size="small"
              locale={{ emptyText: '暂无大 Key' }}
            />
          </div>
        </Card>
      </Col>
    </Row>
  );
}
