import { Button, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EyeOutlined } from '@ant-design/icons';
import type { ApiPerfItem } from '@/api';
import { API_STATUS_MAP } from '../../shared/constants';
import { formatMs } from '../../shared/utils';

interface ApiPerfTableProps {
  list: ApiPerfItem[];
  loading: boolean;
  onViewDetail: (record: ApiPerfItem) => void;
}

export function ApiPerfTable({ list, loading, onViewDetail }: ApiPerfTableProps) {
  const columns: ColumnsType<ApiPerfItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => index + 1,
    },
    { title: '接口路径 apiPath', dataIndex: 'apiPath', key: 'apiPath', ellipsis: true },
    { title: '请求数 requestCount', dataIndex: 'requestCount', key: 'requestCount', width: 120 },
    { title: '成功数 successCount', dataIndex: 'successCount', key: 'successCount', width: 120 },
    { title: '失败数 failCount', dataIndex: 'failCount', key: 'failCount', width: 100 },
    {
      title: '平均耗时 avgTime',
      dataIndex: 'avgTime',
      key: 'avgTime',
      width: 120,
      render: (v: number) => formatMs(v),
    },
    {
      title: '状态 status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const meta = API_STATUS_MAP[status] || { text: status || '-', color: 'default' };
        return <Tag color={meta.color}>{meta.text}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      fixed: 'right',
      render: (_, record) => (
        <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onViewDetail(record)}>
          详情
        </Button>
      ),
    },
  ];

  return (
    <Table<ApiPerfItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      scroll={{ x: 1000 }}
      pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t) => `共 ${t} 条` }}
      size="middle"
    />
  );
}
