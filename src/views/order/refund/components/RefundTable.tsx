import { Button, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CheckOutlined, CloseOutlined, EyeOutlined } from '@ant-design/icons';
import type { AuditAction, RefundItem } from '../types';
import { formatAmount, getRefundStatusDisplay } from '../../shared/utils';

interface RefundTableProps {
  list: RefundItem[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canApprove: boolean;
  canReject: boolean;
  canAuditRecord: (record: RefundItem) => boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onAudit: (record: RefundItem, action: AuditAction) => void;
  onViewDetail: (record: RefundItem) => void;
}

export function RefundTable({
  list,
  loading,
  pagination,
  canApprove,
  canReject,
  canAuditRecord,
  onPageChange,
  onAudit,
  onViewDetail,
}: RefundTableProps) {
  const columns: ColumnsType<RefundItem> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '订单号', dataIndex: 'orderNo', key: 'orderNo', width: 160 },
    { title: '用户名称', dataIndex: 'userName', key: 'userName', width: 110 },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', width: 160, ellipsis: true },
    {
      title: '退款金额',
      dataIndex: 'refundAmount',
      key: 'refundAmount',
      width: 110,
      render: (v: number) => formatAmount(v),
    },
    {
      title: '退款状态',
      dataIndex: 'refundStatus',
      key: 'refundStatus',
      width: 100,
      render: (status: string, record) => {
        const { text, color } = getRefundStatusDisplay(status, record.statusName);
        return <Tag color={color}>{text}</Tag>;
      },
    },
    { title: '申请时间', dataIndex: 'applyTime', key: 'applyTime', width: 170 },
    {
      title: '审核备注',
      dataIndex: 'auditRemark',
      key: 'auditRemark',
      width: 140,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 260,
      fixed: 'right',
      render: (_, record) => {
        const pending = canAuditRecord(record);
        return (
          <Space size="small" wrap>
            {canApprove && pending && (
              <Button
                type="link"
                size="small"
                icon={<CheckOutlined />}
                onClick={() => onAudit(record, 'approve')}
              >
                通过退款
              </Button>
            )}
            {canReject && pending && (
              <Button
                type="link"
                size="small"
                danger
                icon={<CloseOutlined />}
                onClick={() => onAudit(record, 'reject')}
              >
                拒绝退款
              </Button>
            )}
            <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onViewDetail(record)}>
              详情
            </Button>
          </Space>
        );
      },
    },
  ];

  return (
    <Table<RefundItem>
      rowKey="id"
      columns={columns}
      dataSource={list}
      loading={loading}
      scroll={{ x: 1280 }}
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
