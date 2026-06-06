import { Button, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckCircleOutlined,
  EyeOutlined,
  PayCircleOutlined,
  RollbackOutlined,
  StopOutlined,
} from '@ant-design/icons';
import type { OrderItem } from '../types';
import { formatAmount, getOrderStatusDisplay } from '../../shared/utils';
import { formatMoney } from '@/views/goods/product/utils';

interface OrderTableProps {
  list: OrderItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canPay: boolean;
  canCancel: boolean;
  canReceive: boolean;
  canRefund: boolean;
  canPayRecord: (record: OrderItem) => boolean;
  canCancelRecord: (record: OrderItem) => boolean;
  canReceiveRecord: (record: OrderItem) => boolean;
  canRefundRecord: (record: OrderItem) => boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onConfirmPay: (record: OrderItem) => void;
  onCancel: (record: OrderItem) => void;
  onConfirmReceive: (record: OrderItem) => void;
  onApplyRefund: (record: OrderItem) => void;
  onViewDetail: (record: OrderItem) => void;
}

export function OrderTable({
  list,
  loading,
  pagination,
  canPay,
  canCancel,
  canReceive,
  canRefund,
  canPayRecord,
  canCancelRecord,
  canReceiveRecord,
  canRefundRecord,
  onPageChange,
  onConfirmPay,
  onCancel,
  onConfirmReceive,
  onApplyRefund,
  onViewDetail,
}: OrderTableProps) {
  const columns: ColumnsType<OrderItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '订单号', dataIndex: 'orderNo', key: 'orderNo', width: 160 },
    { title: '下单用户', dataIndex: 'userName', key: 'userName', width: 110 },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', ellipsis: true },
    {
      title: '进货价',
      dataIndex: 'costPrice',
      key: 'costPrice',
      width: 120,
      render: (v: number | undefined) => formatMoney(v),
    },
    {
      title: '售价',
      dataIndex: 'salePrice',
      key: 'salePrice',
      width: 100,
      render: (v: number | undefined) => formatMoney(v),
    },
    { title: '购买数量', dataIndex: 'buyQty', key: 'buyQty', width: 90 },
    {
      title: '订单金额',
      dataIndex: 'orderAmount',
      key: 'orderAmount',
      width: 110,
      render: (v: number) => formatAmount(v),
    },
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
      title: '操作',
      key: 'action',
      width: 380,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small" wrap>
          {canPay && canPayRecord(record) && (
            <Button type="link" size="small" icon={<PayCircleOutlined />} onClick={() => onConfirmPay(record)}>
              确认支付
            </Button>
          )}
          {canCancel && canCancelRecord(record) && (
            <Button type="link" size="small" danger icon={<StopOutlined />} onClick={() => onCancel(record)}>
              取消订单
            </Button>
          )}
          {canReceive && canReceiveRecord(record) && (
            <Button
              type="link"
              size="small"
              icon={<CheckCircleOutlined />}
              onClick={() => onConfirmReceive(record)}
            >
              确认收货
            </Button>
          )}
          {canRefund && canRefundRecord(record) && (
            <Button type="link" size="small" icon={<RollbackOutlined />} onClick={() => onApplyRefund(record)}>
              发起退款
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
    <Table<OrderItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      scroll={{ x: 1320 }}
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
