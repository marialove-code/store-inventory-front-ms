import { Descriptions, Modal, Spin, Tag } from 'antd';
import { STOCK_STATUS_MAP } from '../../shared/constants';
import { isLowStock } from '../../shared/utils';

interface StockDetailModalProps {
  open: boolean;
  loading: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function StockDetailModal({ open, loading, data, onClose }: StockDetailModalProps) {
  const availableStock = Number(data?.availableStock ?? 0);
  const warnThreshold = Number(data?.warnThreshold ?? 0);
  const low = data ? isLowStock(availableStock, warnThreshold) : false;
  const status = String(data?.stockStatus ?? '');
  const statusMeta = STOCK_STATUS_MAP[status] || { text: status || '-', color: 'default' };

  return (
    <Modal title="库存详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Spin spinning={loading}>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="分类">{String(data?.categoryName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="可用库存">
            <span style={low ? { color: '#ff4d4f', fontWeight: 600 } : undefined}>{availableStock}</span>
          </Descriptions.Item>
          <Descriptions.Item label="锁定库存">{Number(data?.lockStock ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="预警阈值">{warnThreshold}</Descriptions.Item>
          <Descriptions.Item label="库存状态">
            <Tag color={statusMeta.color}>{statusMeta.text}</Tag>
          </Descriptions.Item>
        </Descriptions>
      </Spin>
    </Modal>
  );
}
