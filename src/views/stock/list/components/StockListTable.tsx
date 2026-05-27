import { Button, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, EyeOutlined } from '@ant-design/icons';
import type { StockListItem } from '../types';
import { STOCK_STATUS_MAP } from '../../shared/constants';
import { isLowStock } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

interface StockListTableProps {
  list: StockListItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canEdit: boolean;
  canDetail: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onEditThreshold: (record: StockListItem) => void;
  onViewDetail: (record: StockListItem) => void;
}

export function StockListTable({
  list,
  loading,
  pagination,
  canEdit,
  canDetail,
  onPageChange,
  onEditThreshold,
  onViewDetail,
}: StockListTableProps) {
  const columns: ColumnsType<StockListItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', ellipsis: true },
    { title: '分类', dataIndex: 'categoryName', key: 'categoryName', width: 120, ellipsis: true },
    { title: '可用库存', dataIndex: 'availableStock', key: 'availableStock', width: 100 },
    { title: '锁定库存', dataIndex: 'lockStock', key: 'lockStock', width: 100 },
    { title: '预警阈值', dataIndex: 'warnThreshold', key: 'warnThreshold', width: 100 },
    {
      title: '库存状态',
      dataIndex: 'stockStatus',
      key: 'stockStatus',
      width: 100,
      render: (status: string) => {
        const meta = STOCK_STATUS_MAP[status] || { text: status || '-', color: 'default' };
        return <Tag color={meta.color}>{meta.text}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {canEdit && (
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEditThreshold(record)}>
              编辑阈值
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
    <Table<StockListItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      scroll={{ x: 900 }}
      rowClassName={(record) =>
        isLowStock(record.availableStock, record.warnThreshold) ? styles.lowStockRow : ''
      }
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
