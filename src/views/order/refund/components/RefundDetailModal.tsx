import { Descriptions, Modal, Spin, Tag } from 'antd';
import { REFUND_STATUS_MAP } from '../../shared/constants';
import { formatAmount } from '../../shared/utils';

interface RefundDetailModalProps {
  open: boolean;
  loading: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function RefundDetailModal({ open, loading, data, onClose }: RefundDetailModalProps) {
  const status = String(data?.refundStatus ?? '');
  const statusMeta = REFUND_STATUS_MAP[status] || { text: status || '-', color: 'default' };

  return (
    <Modal title="退款详情" open={open} onCancel={onClose} footer={null} width={600} destroyOnClose>
      <Spin spinning={loading}>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="订单号">{String(data?.orderNo ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="用户名称">{String(data?.userName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="退款金额">{formatAmount(Number(data?.refundAmount ?? 0))}</Descriptions.Item>
          <Descriptions.Item label="退款状态">
            <Tag color={statusMeta.color}>{statusMeta.text}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="申请时间">{String(data?.applyTime ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="审核备注">{String(data?.auditRemark ?? '-')}</Descriptions.Item>
        </Descriptions>
      </Spin>
    </Modal>
  );
}
