import { Button, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EyeOutlined } from '@ant-design/icons';
import type { StockOutboundItem } from '../types';

interface OutboundTableProps {
  list: StockOutboundItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canDetail: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onViewDetail: (record: StockOutboundItem) => void;
}

export function OutboundTable({
  list,
  loading,
  pagination,
  canDetail,
  onPageChange,
  onViewDetail,
}: OutboundTableProps) {
  const columns: ColumnsType<StockOutboundItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '出库单号', dataIndex: 'outboundNo', key: 'outboundNo', width: 160 },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', ellipsis: true },
    { title: '出库数量', dataIndex: 'outboundQty', key: 'outboundQty', width: 100 },
    { title: '操作人', dataIndex: 'operator', key: 'operator', width: 100 },
    { title: '出库时间', dataIndex: 'createTime', key: 'createTime', width: 170 },
    { title: '备注', dataIndex: 'remark', key: 'remark', ellipsis: true },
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
    <Table<StockOutboundItem>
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
