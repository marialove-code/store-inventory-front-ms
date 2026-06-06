import { Button, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, EyeOutlined, ImportOutlined } from '@ant-design/icons';
import type { StockWarnItem } from '../types';
import styles from '../../shared/styles.module.css';

interface WarnTableProps {
  list: StockWarnItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canEdit: boolean;
  canReceipt: boolean;
  canDetail: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onEditThreshold: (record: StockWarnItem) => void;
  onGoReceipt: (record: StockWarnItem) => void;
  onViewDetail: (record: StockWarnItem) => void;
}

export function WarnTable({
  list,
  loading,
  pagination,
  canEdit,
  canReceipt,
  canDetail,
  onPageChange,
  onEditThreshold,
  onGoReceipt,
  onViewDetail,
}: WarnTableProps) {
  const columns: ColumnsType<StockWarnItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', width: 160, ellipsis: true },
    {
      title: '商品类别',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 120,
      ellipsis: true,
      render: (v: string) => v || '-',
    },
    {
      title: '可用库存',
      dataIndex: 'stock',
      key: 'stock',
      width: 100,
      render: (v: number) => <span style={{ color: '#ff4d4f', fontWeight: 600 }}>{v}</span>,
    },
    { title: '预警阈值', dataIndex: 'stockWarn', key: 'stockWarn', width: 100 },
    {
      title: '缺口数量',
      dataIndex: 'shortageQty',
      key: 'shortageQty',
      width: 100,
      render: (v: number) => <span style={{ color: '#ff4d4f' }}>{v}</span>,
    },
    { title: '最近入库时间', dataIndex: 'lastReceiptTime', key: 'lastReceiptTime', width: 170 },
    {
      title: '操作',
      key: 'action',
      width: 220,
      fixed: 'right',
      render: (_, record) => (
        <Space size={4}>
          {canEdit && (
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEditThreshold(record)}>
              调整阈值
            </Button>
          )}
          {canReceipt && (
            <Button type="link" size="small" icon={<ImportOutlined />} onClick={() => onGoReceipt(record)}>
              补货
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
    <Table<StockWarnItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      scroll={{ x: 1000 }}
      rowClassName={() => styles.lowStockRow}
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
