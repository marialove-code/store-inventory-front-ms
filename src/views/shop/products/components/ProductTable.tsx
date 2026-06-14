import { Button, Modal, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { KeeperProduct } from '../../shared/types';
import { formatMoney, formatSaleDate } from '../../shared/utils';

interface ProductTableProps {
  products: KeeperProduct[];
  loading?: boolean;
  pagination: { current: number; pageSize: number; total: number };
  onPageChange: (page: number, pageSize: number) => void;
  onEdit: (record: KeeperProduct) => void;
  onDelete: (id: string) => void;
}

export function ProductTable({ products, loading, pagination, onPageChange, onEdit, onDelete }: ProductTableProps) {
  const columns: ColumnsType<KeeperProduct> = [
    {
      title: '序号',
      key: 'index',
      width: 80,
      ellipsis: true,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: '商品名称',
      dataIndex: 'productName',
      key: 'productName',
      width: 200,
      ellipsis: true,
    },
    {
      title: '进货单价',
      dataIndex: 'costPrice',
      key: 'costPrice',
      width: 130,
      ellipsis: true,
      render: (v) => formatMoney(v),
    },
    {
      title: '售卖单价',
      dataIndex: 'salePrice',
      key: 'salePrice',
      width: 130,
      ellipsis: true,
      render: (v) => formatMoney(v),
    },
    {
      title: '当前库存',
      dataIndex: 'stock',
      key: 'stock',
      width: 110,
      ellipsis: true,
      render: (v) => <span className="shop-elder-emphasis">{v}</span>,
    },
    {
      title: '厂家',
      dataIndex: 'factory',
      key: 'factory',
      width: 140,
      ellipsis: true,
      render: (v) => v || '—',
    },
    {
      title: '厂家联系方式',
      dataIndex: 'factoryContact',
      key: 'factoryContact',
      width: 150,
      ellipsis: true,
      render: (v) => v || '—',
    },
    {
      title: '备注',
      dataIndex: 'remark',
      key: 'remark',
      width: 160,
      ellipsis: true,
      render: (v) => v || '—',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 170,
      ellipsis: true,
      render: (v) => (v ? formatSaleDate(v) : '—'),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right',
      render: (_, record) => (
        <Space size={4}>
          <Button type="link" size="large" icon={<EditOutlined />} onClick={() => onEdit(record)}>
            修改
          </Button>
          <Button type="link" size="large" danger icon={<DeleteOutlined />} onClick={() => onDelete(record.id)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="shop-elder-table">
      <Table<KeeperProduct>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={products}
        tableLayout="fixed"
        scroll={{ x: 1450 }}
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        showTotal: (total) => `共 ${total} 条`,
        onChange: onPageChange,
      }}
      />
    </div>
  );
}
