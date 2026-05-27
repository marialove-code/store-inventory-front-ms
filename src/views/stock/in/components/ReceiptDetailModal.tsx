import { Descriptions, Modal, Spin } from 'antd';

interface ReceiptDetailModalProps {
  open: boolean;
  loading: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function ReceiptDetailModal({ open, loading, data, onClose }: ReceiptDetailModalProps) {
  return (
    <Modal title="入库单详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Spin spinning={loading}>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="入库单号">{String(data?.receiptNo ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="入库数量">{Number(data?.receiptQty ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="操作人">{String(data?.operator ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="入库时间">{String(data?.createTime ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="备注">{String(data?.remark ?? '-')}</Descriptions.Item>
        </Descriptions>
      </Spin>
    </Modal>
  );
}
