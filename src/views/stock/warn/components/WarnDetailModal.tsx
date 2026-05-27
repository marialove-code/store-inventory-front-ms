import { Descriptions, Modal, Spin } from 'antd';

interface WarnDetailModalProps {
  open: boolean;
  loading: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function WarnDetailModal({ open, loading, data, onClose }: WarnDetailModalProps) {
  return (
    <Modal title="预警商品详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Spin spinning={loading}>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="可用库存">{Number(data?.availableStock ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="预警阈值">{Number(data?.warnThreshold ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="缺口数量">{Number(data?.shortageQty ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="最近入库时间">{String(data?.lastReceiptTime ?? '-')}</Descriptions.Item>
        </Descriptions>
      </Spin>
    </Modal>
  );
}
