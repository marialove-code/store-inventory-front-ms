import { Descriptions, Modal, Tag } from 'antd';
import type { DeliveryOrderItem } from '../types';
import { formatAmount, getOrderStatusDisplay } from '../../shared/utils';

interface DeliveryDetailModalProps {
  open: boolean;
  data: DeliveryOrderItem | null;
  onClose: () => void;
}

export function DeliveryDetailModal({ open, data, onClose }: DeliveryDetailModalProps) {
  const status = data?.orderStatus ?? '';
  const { text: statusText, color: statusColor } = getOrderStatusDisplay(status, data?.statusName);

  return (
    <Modal title="订单详情" open={open} onCancel={onClose} footer={null} width={600} destroyOnClose>
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="订单号">{data?.orderNo ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="用户名称">{data?.userName ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="商品名称">{data?.goodsName ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="购买数量">{data?.buyQty ?? 0}</Descriptions.Item>
        <Descriptions.Item label="订单金额">{formatAmount(data?.orderAmount ?? 0)}</Descriptions.Item>
        <Descriptions.Item label="物流单号">{data?.logisticsNo ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="订单状态">
          <Tag color={statusColor}>{statusText}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="创建时间">{data?.createTime ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="备注">{data?.remark ?? '-'}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
