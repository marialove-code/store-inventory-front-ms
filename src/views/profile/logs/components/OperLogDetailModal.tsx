import { Descriptions, Modal, Tag } from 'antd';
import type { OperLogItem } from '../../shared/types';

interface OperLogDetailModalProps {
  open: boolean;
  record: OperLogItem | null;
  onClose: () => void;
}

export function OperLogDetailModal({ open, record, onClose }: OperLogDetailModalProps) {
  const success = record?.operateResult === 'SUCCESS';

  return (
    <Modal title="操作日志详情" open={open} onCancel={onClose} footer={null} width={640} destroyOnClose>
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="操作时间">{record?.operateTime ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="操作模块">{record?.module ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="请求接口">{record?.requestUrl ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="请求方式">{record?.requestMethod ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="操作类型">{record?.operateType ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="操作结果">
          <Tag color={success ? 'success' : 'error'}>{success ? '成功' : '失败'}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="请求参数">{record?.requestParams ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="响应信息">{record?.responseMsg ?? '-'}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
