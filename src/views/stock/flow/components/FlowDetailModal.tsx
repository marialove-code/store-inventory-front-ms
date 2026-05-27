import { Descriptions, Modal, Spin, Tag } from 'antd';
import { OPERATE_TYPE_MAP } from '../../shared/constants';

interface FlowDetailModalProps {
  open: boolean;
  loading: boolean;
  data: Record<string, unknown> | null;
  onClose: () => void;
}

export function FlowDetailModal({ open, loading, data, onClose }: FlowDetailModalProps) {
  const operateType = String(data?.operateType ?? '');
  const changeStock = Number(data?.changeStock ?? 0);

  return (
    <Modal title="流水详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Spin spinning={loading}>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="商品名称">{String(data?.goodsName ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="变动前数量">{Number(data?.beforeStock ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="变动数量">
            <span style={{ color: changeStock >= 0 ? '#52c41a' : '#ff4d4f' }}>
              {changeStock > 0 ? `+${changeStock}` : changeStock}
            </span>
          </Descriptions.Item>
          <Descriptions.Item label="变动后数量">{Number(data?.afterStock ?? 0)}</Descriptions.Item>
          <Descriptions.Item label="操作类型">
            <Tag>{OPERATE_TYPE_MAP[operateType] || operateType || '-'}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="业务单号">{String(data?.bizNo ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="操作人">{String(data?.operator ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="操作时间">{String(data?.createTime ?? '-')}</Descriptions.Item>
          <Descriptions.Item label="备注">{String(data?.remark ?? '-')}</Descriptions.Item>
        </Descriptions>
      </Spin>
    </Modal>
  );
}
