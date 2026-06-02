import { Button, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined } from '@ant-design/icons';
import type { ShopProduct } from '@/api';

interface ProductTableProps {
  products: ShopProduct[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  onPageChange: (page: number, pageSize: number) => void;
  onEditPrice: (record: ShopProduct) => void;
}

function formatMoney(value?: number) {
  if (value == null || !Number.isFinite(value)) return '-';
  return `¥${value.toFixed(2)}`;
}

export function ProductTable({
  products,
  loading,
  pagination,
  onPageChange,
  onEditPrice,
}: ProductTableProps) {
  const columns: ColumnsType<ShopProduct> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '商品名称', dataIndex: 'productName', key: 'productName', ellipsis: true },
    {
      title: '进价',
      dataIndex: 'costPrice',
      key: 'costPrice',
      width: 100,
      render: (v) => formatMoney(v),
    },
    {
      title: '售价',
      dataIndex: 'salePrice',
      key: 'salePrice',
      width: 100,
      render: (v) => formatMoney(v),
    },
    {
      title: '实时库存',
      dataIndex: 'stock',
      key: 'stock',
      width: 100,
      render: (v) => (Number.isFinite(v) ? v : '-'),
    },
    {
      title: '货源',
      dataIndex: 'source',
      key: 'source',
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      fixed: 'right',
      render: (_, record) => (
        <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEditPrice(record)}>
          改售价
        </Button>
      ),
    },
  ];

  return (
    <Table<ShopProduct>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={products}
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
