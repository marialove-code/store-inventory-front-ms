import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ShopSaleRecord } from '@/api';

interface RecordTableProps {
  records: ShopSaleRecord[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  onPageChange: (page: number, pageSize: number) => void;
}

function formatMoney(value?: number) {
  if (value == null || !Number.isFinite(value)) return '-';
  return `¥${value.toFixed(2)}`;
}

function formatTime(value?: string) {
  if (!value) return '-';
  return value.replace('T', ' ').slice(0, 19);
}

export function RecordTable({ records, loading, pagination, onPageChange }: RecordTableProps) {
  const columns: ColumnsType<ShopSaleRecord> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '商品名称', dataIndex: 'productName', key: 'productName', ellipsis: true },
    { title: '购买数量', dataIndex: 'quantity', key: 'quantity', width: 100 },
    {
      title: '销售单价',
      dataIndex: 'salePrice',
      key: 'salePrice',
      width: 110,
      render: (v) => formatMoney(v),
    },
    {
      title: '总金额',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 110,
      render: (v) => formatMoney(v),
    },
    {
      title: '单笔利润',
      dataIndex: 'profit',
      key: 'profit',
      width: 110,
      render: (v) => <span style={{ color: '#52c41a' }}>{formatMoney(v)}</span>,
    },
    {
      title: '销售时间',
      dataIndex: 'saleTime',
      key: 'saleTime',
      width: 170,
      render: (v) => formatTime(v),
    },
  ];

  return (
    <Table<ShopSaleRecord>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={records}
      scroll={{ x: 900 }}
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
