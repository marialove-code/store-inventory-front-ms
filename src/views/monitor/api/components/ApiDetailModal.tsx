import { Descriptions, Modal, Tag } from 'antd';
import type { ApiPerfItem } from '@/api';
import { API_STATUS_MAP } from '../../shared/constants';
import { formatMs } from '../../shared/utils';

interface ApiDetailModalProps {
  open: boolean;
  record: ApiPerfItem | null;
  onClose: () => void;
}

export function ApiDetailModal({ open, record, onClose }: ApiDetailModalProps) {
  const status = record?.status ?? '';
  const statusMeta = API_STATUS_MAP[status] || { text: status || '-', color: 'default' };

  return (
    <Modal title="接口性能详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="接口路径 apiPath">{record?.apiPath ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="请求数 requestCount">{record?.requestCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="成功数 successCount">{record?.successCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="失败数 failCount">{record?.failCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="平均耗时 avgTime">{formatMs(record?.avgTime ?? 0)}</Descriptions.Item>
        <Descriptions.Item label="状态 status">
          <Tag color={statusMeta.color}>{statusMeta.text}</Tag>
        </Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
