import { Descriptions, Modal, Spin } from 'antd';

interface OutboundDetailModalProps {
  open: boolean;
  loading: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function OutboundDetailModal({ open, loading, data, onClose }: OutboundDetailModalProps) {
  return (
    <Modal title="出库单详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Spin spinning={loading}>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="出库单号">{String(data?.outboundNo ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="出库数量">{Number(data?.outboundQty ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="操作人">{String(data?.operator ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="出库时间">{String(data?.createTime ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="备注">{String(data?.remark ?? '-')}</Descriptions.Item>
        </Descriptions>
      </Spin>
    </Modal>
  );
}
