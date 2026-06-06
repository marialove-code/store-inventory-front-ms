import { Descriptions, Modal, Tag } from 'antd';
import { OPERATE_TYPE_MAP } from '../../shared/constants';

interface FlowDetailModalProps {
  open: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function FlowDetailModal({ open, data, onClose }: FlowDetailModalProps) {
  const operateType = String(data?.operateType ?? data?.operate_type ?? '');
  const changeStock = Number(data?.changeStock ?? data?.change_stock ?? 0);

  return (
    <Modal title="流水详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="商品名称">{String(data?.goodsName ?? data?.goods_name ?? '-')}</Descriptions.Item>
        <Descriptions.Item label="变动前数量">
          {Number(data?.beforeStock ?? data?.before_stock ?? 0)}
        </Descriptions.Item>
        <Descriptions.Item label="变动数量">
          <span style={{ color: changeStock >= 0 ? '#52c41a' : '#ff4d4f' }}>
            {changeStock > 0 ? `+${changeStock}` : changeStock}
          </span>
        </Descriptions.Item>
        <Descriptions.Item label="变动后数量">
          {Number(data?.afterStock ?? data?.after_stock ?? 0)}
        </Descriptions.Item>
        <Descriptions.Item label="操作类型">
          <Tag>{OPERATE_TYPE_MAP[operateType] || operateType || '-'}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="业务单号">{String(data?.bizNo ?? data?.biz_no ?? '-')}</Descriptions.Item>
        <Descriptions.Item label="操作人">{String(data?.operator ?? '-')}</Descriptions.Item>
        <Descriptions.Item label="操作时间">
          {String(data?.createTime ?? data?.create_time ?? '-')}
        </Descriptions.Item>
        <Descriptions.Item label="备注">{String(data?.remark ?? '-')}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
