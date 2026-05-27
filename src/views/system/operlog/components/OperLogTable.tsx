import { Button, Table, Tag } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { SystemOperLogItem } from '../types';
import { formatCostTime, isSensitiveOperLog } from '../utils';
import styles from '../styles.module.css';

interface OperLogTableProps {
  list: SystemOperLogItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  onTableChange: (pag: TablePaginationConfig) => void;
  onViewDetail: (record: SystemOperLogItem) => void;
}

const methodColor: Record<string, string> = {
  GET: 'blue',
  POST: 'green',
  PUT: 'orange',
  DELETE: 'red',
};

export function OperLogTable({
  list,
  loading,
  pagination,
  onTableChange,
  onViewDetail,
}: OperLogTableProps) {
  const columns: ColumnsType<SystemOperLogItem> = [
    {
      title: '序号',
      key: 'index',
      width: 64,
      align: 'center',
      render: (_v, _r, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '用户账号', dataIndex: 'userName', key: 'userName', width: 100, ellipsis: true },
    { title: '用户昵称', dataIndex: 'nickName', key: 'nickName', width: 100, ellipsis: true },
    { title: '操作模块', dataIndex: 'module', key: 'module', width: 100 },
    { title: '操作类型', dataIndex: 'operateType', key: 'operateType', width: 80 },
    {
      title: '请求接口 URL',
      dataIndex: 'requestUrl',
      key: 'requestUrl',
      width: 200,
      ellipsis: true,
    },
    {
      title: '请求方法',
      dataIndex: 'requestMethod',
      key: 'requestMethod',
      width: 88,
      render: (method: SystemOperLogItem['requestMethod']) => (
        <Tag color={methodColor[method] ?? 'default'}>{method}</Tag>
      ),
    },
    {
      title: '操作状态',
      dataIndex: 'operateStatus',
      key: 'operateStatus',
      width: 88,
      render: (status: SystemOperLogItem['operateStatus']) => (
        <Tag color={status === 'SUCCESS' ? 'success' : 'error'}>
          {status === 'SUCCESS' ? '成功' : '失败'}
        </Tag>
      ),
    },
    {
      title: '耗时',
      dataIndex: 'costTime',
      key: 'costTime',
      width: 88,
      render: (ms: number) => (
        <span className={ms >= 1000 ? styles.costSlow : undefined}>{formatCostTime(ms)}</span>
      ),
    },
    { title: '操作 IP', dataIndex: 'operateIp', key: 'operateIp', width: 130 },
    { title: '操作时间', dataIndex: 'operateTime', key: 'operateTime', width: 170 },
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
    <Table<SystemOperLogItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      size="middle"
      scroll={{ x: 1500 }}
      rowClassName={(record) => (isSensitiveOperLog(record) ? styles.sensitiveRow : '')}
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
