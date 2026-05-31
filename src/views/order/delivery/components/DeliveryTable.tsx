import { Button, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CarOutlined, EyeOutlined } from '@ant-design/icons';
import type { DeliveryOrderItem } from '../types';
import { formatAmount, getOrderStatusDisplay } from '../../shared/utils';

interface DeliveryTableProps {
  list: DeliveryOrderItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canDelivery: boolean;
  canDeliveryRecord: (record: DeliveryOrderItem) => boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onOpenDelivery: (record: DeliveryOrderItem) => void;
  onViewDetail: (record: DeliveryOrderItem) => void;
}

export function DeliveryTable({
  list,
  loading,
  pagination,
  canDelivery,
  canDeliveryRecord,
  onPageChange,
  onOpenDelivery,
  onViewDetail,
}: DeliveryTableProps) {
  const columns: ColumnsType<DeliveryOrderItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '订单号', dataIndex: 'orderNo', key: 'orderNo', width: 160 },
    { title: '用户名称', dataIndex: 'userName', key: 'userName', width: 110 },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', width: 160, ellipsis: true },
    { title: '购买数量', dataIndex: 'buyQty', key: 'buyQty', width: 90 },
    {
      title: '订单金额',
      dataIndex: 'orderAmount',
      key: 'orderAmount',
      width: 110,
      render: (v: number) => formatAmount(v),
    },
    { title: '物流单号', dataIndex: 'logisticsNo', key: 'logisticsNo', width: 150, render: (v) => v || '-' },
    {
      title: '订单状态',
      dataIndex: 'orderStatus',
      key: 'orderStatus',
      width: 100,
      render: (status: string, record) => {
        const { text, color } = getOrderStatusDisplay(status, record.statusName);
        return <Tag color={color}>{text}</Tag>;
      },
    },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 170 },
    {
      title: '备注',
      dataIndex: 'remark',
      key: 'remark',
      width: 120,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {canDelivery && canDeliveryRecord(record) && (
            <Button type="link" size="small" icon={<CarOutlined />} onClick={() => onOpenDelivery(record)}>
              发货
            </Button>
          )}
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onViewDetail(record)}>
            详情
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Table<DeliveryOrderItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      scroll={{ x: 1400 }}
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
