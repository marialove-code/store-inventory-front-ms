import { Button, Card, DatePicker, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import { SAAS_CARD_STYLE } from '@/constants';
import type { LoginLogItem, LoginLogSearchParams } from '../../shared/types';
import { isAbnormalLogin } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface LoginLogSectionProps {
  list: LoginLogItem[];
  searchParams: LoginLogSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<LoginLogSearchParams>>;
}

export function LoginLogSection({ list, searchParams, setSearchParams }: LoginLogSectionProps) {
  const columns: ColumnsType<LoginLogItem> = [
    { title: '登录时间', dataIndex: 'loginTime', key: 'loginTime', width: 170 },
    { title: '登录 IP', dataIndex: 'loginIp', key: 'loginIp', width: 140 },
    { title: '设备与浏览器信息', dataIndex: 'deviceInfo', key: 'deviceInfo', ellipsis: true },
    { title: '登录地点', dataIndex: 'loginAddress', key: 'loginAddress', width: 130 },
    {
      title: '登录状态',
      dataIndex: 'loginStatus',
      key: 'loginStatus',
      width: 100,
      render: (status: string) => (
        <Tag color={status === 'SUCCESS' ? 'success' : 'error'}>
          {status === 'SUCCESS' ? '成功' : '异常'}
        </Tag>
      ),
    },
  ];

  const handleReset = () => setSearchParams({ timeRange: null });

  return (
    <Card title="登录日志" variant="borderless" style={SAAS_CARD_STYLE} className={styles.section}>
      <div className={styles.searchBar}>
        <RangePicker
          className={styles.searchDateRange}
          placeholder={['开始日期', '结束日期']}
          value={searchParams.timeRange}
          onChange={(v) => setSearchParams({ timeRange: v as LoginLogSearchParams['timeRange'] })}
        />
        <Space>
          <Button type="primary" icon={<SearchOutlined />} onClick={() => setSearchParams((p) => ({ ...p }))}>
            查询
          </Button>
          <Button icon={<ReloadOutlined />} onClick={handleReset}>
            重置
          </Button>
        </Space>
      </div>
      <Table<LoginLogItem>
        rowKey="id"
        columns={columns}
        dataSource={list}
        size="middle"
        scroll={{ x: 900 }}
        rowClassName={(record) => (isAbnormalLogin(record) ? styles.abnormalRow : '')}
        pagination={{ pageSize: 5, showSizeChanger: true, showTotal: (t) => `共 ${t} 条` }}
      />
    </Card>
  );
}
