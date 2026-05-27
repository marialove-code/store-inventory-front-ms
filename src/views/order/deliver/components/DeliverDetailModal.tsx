import { Descriptions, Modal, Spin, Tag } from 'antd';
import { ORDER_STATUS_MAP } from '../../shared/constants';
import { formatAmount } from '../../shared/utils';

interface DeliverDetailModalProps {
  open: boolean;
  loading: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function DeliverDetailModal({ open, loading, data, onClose }: DeliverDetailModalProps) {
  const status = String(data?.orderStatus ?? '');
  const statusMeta = ORDER_STATUS_MAP[status] || { text: status || '-', color: 'default' };

  return (
    <Modal title="订单详情" open={open} onCancel={onClose} footer={null} width={600} destroyOnClose>
      <Spin spinning={loading}>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="订单号">{String(data?.orderNo ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="用户名称">{String(data?.userName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="购买数量">{Number(data?.buyQty ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="订单金额">{formatAmount(Number(data?.orderAmount ?? 0))}</Descriptions.Item>
          <Descriptions.Item label="物流单号">{String(data?.logisticsNo ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="订单状态">
            <Tag color={statusMeta.color}>{statusMeta.text}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="创建时间">{String(data?.createTime ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="备注">{String(data?.remark ?? '-')}</Descriptions.Item>
        </Descriptions>
      </Spin>
    </Modal>
  );
}
