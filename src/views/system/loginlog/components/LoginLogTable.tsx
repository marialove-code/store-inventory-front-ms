import { Button, Table, Tag } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { SystemLoginLogItem } from '../types';
import { isAbnormalLogin } from '../utils';
import styles from '../styles.module.css';

interface LoginLogTableProps {
  list: SystemLoginLogItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  onTableChange: (pag: TablePaginationConfig) => void;
  onViewDetail: (record: SystemLoginLogItem) => void;
}

export function LoginLogTable({
  list,
  loading,
  pagination,
  onTableChange,
  onViewDetail,
}: LoginLogTableProps) {
  const columns: ColumnsType<SystemLoginLogItem> = [
    {
      title: '序号',
      key: 'index',
      width: 64,
      align: 'center',
      render: (_v, _r, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '用户账号', dataIndex: 'userName', key: 'userName', width: 110, ellipsis: true },
    { title: '用户昵称', dataIndex: 'nickName', key: 'nickName', width: 110, ellipsis: true },
    { title: '登录IP', dataIndex: 'loginIp', key: 'loginIp', width: 130 },
    { title: '登录地点', dataIndex: 'loginAddress', key: 'loginAddress', width: 130, ellipsis: true },
    {
      title: '浏览器/设备信息',
      dataIndex: 'deviceInfo',
      key: 'deviceInfo',
      width: 200,
      ellipsis: true,
    },
    {
      title: '登录状态',
      dataIndex: 'loginStatus',
      key: 'loginStatus',
      width: 90,
      render: (status: SystemLoginLogItem['loginStatus']) => (
        <Tag color={status === 'SUCCESS' ? 'success' : 'error'}>
          {status === 'SUCCESS' ? '成功' : '失败'}
        </Tag>
      ),
    },
    {
      title: '失败原因',
      dataIndex: 'failReason',
      key: 'failReason',
      width: 120,
      ellipsis: true,
      render: (text: string | undefined) =>
        text ? <span className={styles.failReason}>{text}</span> : '—',
    },
    { title: '登录时间', dataIndex: 'loginTime', key: 'loginTime', width: 170 },
    {
      title: '操作',
      key: 'action',
      width: 100,
      fixed: 'right',
      render: (_v, record) => (
        <Button type="link" size="small" onClick={() => onViewDetail(record)}>
          查看详情
        </Button>
      ),
    },
  ];

  return (
    <Table<SystemLoginLogItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      size="middle"
      scroll={{ x: 1200 }}
      rowClassName={(record) => (isAbnormalLogin(record) ? styles.abnormalRow : '')}
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total) => `共 ${total} 条`,
        pageSizeOptions: ['10', '20', '50'],
      }}
      onChange={onTableChange}
    />
  );
}
