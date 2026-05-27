import { Button, Card, Col, Input, Row, Space, Statistic, Table } from 'antd';
import { SearchOutlined, ReloadOutlined, DatabaseOutlined } from '@ant-design/icons';
import type { RedisKeyVO, RedisMonitorVO } from '../types';
import styles from '../styles.module.css';

interface RedisPanelProps {
  redisInfo: RedisMonitorVO;
  redisKeyList: RedisKeyVO[];
  redisSearch: string;
  redisLoading: boolean;
  redisPagination: { current: number; pageSize: number; total: number };
  canRedisDelete: boolean;
  onRedisSearchChange: (value: string) => void;
  onRedisSearch: () => void;
  onRedisReset: () => void;
  onRedisPageChange: (page: number, pageSize: number) => void;
  onDeleteRedisKey: (key: string) => void;
}

export function RedisPanel({
  redisInfo,
  redisKeyList,
  redisSearch,
  redisLoading,
  redisPagination,
  canRedisDelete,
  onRedisSearchChange,
  onRedisSearch,
  onRedisReset,
  onRedisPageChange,
  onDeleteRedisKey,
}: RedisPanelProps) {
  const redisKeyColumns = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_: unknown, __: unknown, index: number) =>
        (redisPagination.current - 1) * redisPagination.pageSize + index + 1,
    },
    { title: 'Redis Key', dataIndex: 'key', key: 'key', ellipsis: true },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_: unknown, record: RedisKeyVO) => (
        <>
          {canRedisDelete && (
            <Button type="link" size="small" danger onClick={() => onDeleteRedisKey(record.key)}>
              删除
            </Button>
          )}
        </>
      ),
    },
  ];

  return (
    <Card
      className={styles.redisPanel}
      title={
        <>
          <DatabaseOutlined /> Redis 快捷操作面板
        </>
      }
      size="small"
    >
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Statistic
            title="Redis 连接状态"
            value={redisInfo.connectStatus}
            valueStyle={{
              color: redisInfo.connectStatus === '连接正常' ? '#3f8600' : '#cf1322',
            }}
          />
        </Col>
        <Col span={6}>
          <Statistic title="当前在线用户数" value={redisInfo.onlineUserCount} />
        </Col>
        <Col span={6}>
          <Statistic title="内存占用" value={redisInfo.usedMemory} />
        </Col>
        <Col span={6}>
          <Statistic title="Redis Key 总数" value={redisInfo.totalKey} />
        </Col>
      </Row>

      <Space className={styles.redisToolbar}>
        <Input
          className={styles.redisSearchInput}
          placeholder="搜索 Redis Key"
          value={redisSearch}
          onChange={(e) => onRedisSearchChange(e.target.value)}
          onPressEnter={onRedisSearch}
        />
        <Button type="primary" icon={<SearchOutlined />} onClick={onRedisSearch} loading={redisLoading}>
          搜索
        </Button>
        <Button icon={<ReloadOutlined />} onClick={onRedisReset}>
          重置
        </Button>
      </Space>

      <div className={styles.redisTableWrap}>
        <Table<RedisKeyVO>
          rowKey="key"
          size="small"
          loading={redisLoading}
          columns={redisKeyColumns}
          dataSource={redisKeyList}
          pagination={{
            ...redisPagination,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: onRedisPageChange,
          }}
          scroll={{ x: 800 }}
        />
      </div>
    </Card>
  );
}
