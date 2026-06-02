import { Descriptions, Modal, Tag } from 'antd';
import type { ApiPerfItem } from '@/api';
import { formatMs } from '../../shared/utils';
import {
  formatApiItemSuccessRate,
  formatLastAccessTime,
  getApiStatusMeta,
  getAvgTimeTextColor,
} from '../utils';

interface ApiDetailModalProps {
  open: boolean;
  record: ApiPerfItem | null;
  onClose: () => void;
}

export function ApiDetailModal({ open, record, onClose }: ApiDetailModalProps) {
  const statusMeta = getApiStatusMeta(record?.status ?? '');
  const avgTime = record?.avgTime ?? 0;

  return (
    <Modal title="接口详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="接口路径">{record?.apiPath ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="请求数">{record?.requestCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="成功数">{record?.successCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="失败数">{record?.failCount ?? 0}</Descriptions.Item>
        <Descriptions.Item label="平均耗时">
          <span style={{ color: getAvgTimeTextColor(avgTime) }}>{formatMs(avgTime)}</span>
        </Descriptions.Item>
        <Descriptions.Item label="成功率">
          {record ? formatApiItemSuccessRate(record) : '-'}
        </Descriptions.Item>
        <Descriptions.Item label="最后访问时间">
          {formatLastAccessTime(record?.lastAccessTime)}
        </Descriptions.Item>
        <Descriptions.Item label="状态">
          <Tag color={statusMeta.color}>{statusMeta.text}</Tag>
        </Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
