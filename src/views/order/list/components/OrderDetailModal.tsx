import { Descriptions, Modal, Tag } from 'antd';
import { formatAmount, getOrderStatusDisplay, normalizeOrderStatus } from '../../shared/utils';
import { formatMoney, numOrUndef } from '@/views/goods/product/utils';

interface OrderDetailModalProps {
  open: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function OrderDetailModal({ open, data, onClose }: OrderDetailModalProps) {
  const statusName =
    data?.statusName != null || data?.status_name != null
      ? String(data?.statusName ?? data?.status_name)
      : undefined;
  const status = normalizeOrderStatus(data?.orderStatus ?? data?.order_status ?? data?.status, statusName);
  const { text: statusText, color: statusColor } = getOrderStatusDisplay(status, statusName);

  return (
    <Modal title="订单详情" open={open} onCancel={onClose} footer={null} width={600} destroyOnClose>
      <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="订单号">{String(data?.orderNo ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="下单用户">{String(data?.userName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="进货价（成本价）">
            {formatMoney(numOrUndef(data?.costPrice ?? data?.cost_price))}
          </Descriptions.Item>
          <Descriptions.Item label="售价">
            {formatMoney(numOrUndef(data?.salePrice ?? data?.sale_price))}
          </Descriptions.Item>
          <Descriptions.Item label="购买数量">{Number(data?.buyQty ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="订单金额">{formatAmount(Number(data?.orderAmount ?? 0))}</Descriptions.Item>
          <Descriptions.Item label="订单状态">
            <Tag color={statusColor}>{statusText}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="物流单号">{String(data?.logisticsNo ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="创建时间">{String(data?.createTime ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="备注">{String(data?.remark ?? '-')}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
