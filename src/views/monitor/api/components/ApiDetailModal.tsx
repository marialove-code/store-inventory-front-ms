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
    <Modal title="??????" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="????">{record?.apiPath ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="???">{record?.requestCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="???">{record?.successCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="???">{record?.failCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="????">{formatMs(record?.avgTime ?? 0)}</Descriptions.Item>
        <Descriptions.Item label="??">
          <Tag color={statusMeta.color}>{statusMeta.text}</Tag>
        </Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
