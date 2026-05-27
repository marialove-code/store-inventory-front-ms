import { Button, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CarOutlined, EyeOutlined } from '@ant-design/icons';
import type { DeliverOrderItem } from '../types';
import { ORDER_STATUS_MAP } from '../../shared/constants';

interface DeliverTableProps {
  list: DeliverOrderItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canDeliver: boolean;
  canDetail: boolean;
  canDeliverRecord: (record: DeliverOrderItem) => boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onDeliver: (record: DeliverOrderItem) => void;
  onViewDetail: (record: DeliverOrderItem) => void;
}

export function DeliverTable({
  list,
  loading,
  pagination,
  canDeliver,
  canDetail,
  canDeliverRecord,
  onPageChange,
  onDeliver,
  onViewDetail,
}: DeliverTableProps) {
  const columns: ColumnsType<DeliverOrderItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '订单号', dataIndex: 'orderNo', key: 'orderNo', width: 160 },
    { title: '用户名称', dataIndex: 'userName', key: 'userName', width: 110 },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', ellipsis: true },
    { title: '物流单号', dataIndex: 'logisticsNo', key: 'logisticsNo', width: 150, render: (v) => v || '-' },
    {
      title: '订单状态',
      dataIndex: 'orderStatus',
      key: 'orderStatus',
      width: 100,
      render: (status: string) => {
        const meta = ORDER_STATUS_MAP[status] || { text: status || '-', color: 'default' };
        return <Tag color={meta.color}>{meta.text}</Tag>;
      },
    },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 170 },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {canDeliver && canDeliverRecord(record) && (
            <Button type="link" size="small" icon={<CarOutlined />} onClick={() => onDeliver(record)}>
              发货
            </Button>
          )}
          {canDetail && (
            <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onViewDetail(record)}>
              详情
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <Table<DeliverOrderItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      scroll={{ x: 1000 }}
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
