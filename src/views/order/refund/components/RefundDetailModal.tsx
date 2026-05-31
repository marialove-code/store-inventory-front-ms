import { Descriptions, Modal, Tag } from 'antd';
import type { RefundItem } from '../types';
import { formatAmount, getRefundStatusDisplay } from '../../shared/utils';

interface RefundDetailModalProps {
  open: boolean;
  data: RefundItem | null;
  onClose: () => void;
}

export function RefundDetailModal({ open, data, onClose }: RefundDetailModalProps) {
  const { text: statusText, color: statusColor } = getRefundStatusDisplay(
    data?.refundStatus ?? '',
    data?.statusName
  );

  return (
    <Modal title="退款详情" open={open} onCancel={onClose} footer={null} width={600} destroyOnClose>
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="订单号">{data?.orderNo ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="用户名称">{data?.userName ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="商品名称">{data?.goodsName ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="退款金额">{formatAmount(data?.refundAmount ?? 0)}</Descriptions.Item>
        <Descriptions.Item label="退款状态">
          <Tag color={statusColor}>{statusText}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="申请时间">{data?.applyTime ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="审核备注">{data?.auditRemark ?? '-'}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
