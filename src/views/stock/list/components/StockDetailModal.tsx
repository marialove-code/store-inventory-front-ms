import { Descriptions, Modal, Tag } from 'antd';
import { getStockStatusMeta } from '../../shared/constants';
import { isLowStock } from '../../shared/utils';

interface StockDetailModalProps {
  open: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function StockDetailModal({ open, data, onClose }: StockDetailModalProps) {
  const stock = Number(data?.stock ?? 0);
  const stockWarn = Number(data?.stockWarn ?? 0);
  const low = data ? isLowStock(stock, stockWarn) : false;
  const statusMeta = getStockStatusMeta(data?.stockStatus != null ? Number(data.stockStatus) : undefined);

  return (
    <Modal title="库存详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="分类">{String(data?.categoryName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="可用库存">
            <span style={low ? { color: '#ff4d4f', fontWeight: 600 } : undefined}>{stock}</span>
          </Descriptions.Item>
          <Descriptions.Item label="锁定库存">{Number(data?.lockStock ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="预警阈值">{stockWarn}</Descriptions.Item>
          <Descriptions.Item label="库存状态">
            <Tag color={statusMeta.color}>{statusMeta.text}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="创建时间">{String(data?.createTime ?? '-')}</Descriptions.Item>
        </Descriptions>
    </Modal>
  );
}
