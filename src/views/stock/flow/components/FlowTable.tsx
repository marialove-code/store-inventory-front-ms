import { Button, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EyeOutlined } from '@ant-design/icons';
import type { StockFlowItem } from '../types';
import { OPERATE_TYPE_MAP } from '../../shared/constants';

interface FlowTableProps {
  list: StockFlowItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canDetail: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onViewDetail: (record: StockFlowItem) => void;
}

export function FlowTable({
  list,
  loading,
  pagination,
  canDetail,
  onPageChange,
  onViewDetail,
}: FlowTableProps) {
  const columns: ColumnsType<StockFlowItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', ellipsis: true },
    { title: '变动前', dataIndex: 'beforeStock', key: 'beforeStock', width: 90 },
    {
      title: '变动数量',
      dataIndex: 'changeStock',
      key: 'changeStock',
      width: 100,
      render: (v: number) => (
        <span style={{ color: v >= 0 ? '#52c41a' : '#ff4d4f', fontWeight: 500 }}>
          {v > 0 ? `+${v}` : v}
        </span>
      ),
    },
    { title: '变动后', dataIndex: 'afterStock', key: 'afterStock', width: 90 },
    {
      title: '操作类型',
      dataIndex: 'operateType',
      key: 'operateType',
      width: 100,
      render: (t: string) => <Tag>{OPERATE_TYPE_MAP[t] || t}</Tag>,
    },
    { title: '操作人', dataIndex: 'operator', key: 'operator', width: 100 },
    { title: '操作时间', dataIndex: 'createTime', key: 'createTime', width: 170 },
    {
      title: '操作',
      key: 'action',
      width: 100,
      fixed: 'right',
      render: (_, record) =>
        canDetail ? (
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onViewDetail(record)}>
            详情
          </Button>
        ) : null,
    },
  ];

  return (
    <Table<StockFlowItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      scroll={{ x: 1100 }}
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        showTotal: (total) => `共 ${total} 条`,
        onChange: onPageChange,
      }}
    />
  );
}
