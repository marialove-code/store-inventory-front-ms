import { Descriptions, Modal, Tag } from 'antd';
import type { SystemOperLogItem } from '../types';
import { formatCostTime, isSensitiveOperLog } from '../utils';

interface OperLogDetailModalProps {
  open: boolean;
  record: SystemOperLogItem | null;
  onClose: () => void;
}

export function OperLogDetailModal({ open, record, onClose }: OperLogDetailModalProps) {
  const success = record?.operateStatus === 'SUCCESS';

  return (
    <Modal title="操作日志详情" open={open} onCancel={onClose} footer={null} width={680} destroyOnClose>
      {record && (
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="用户账号">{record.userName}</Descriptions.Item>
          <Descriptions.Item label="用户昵称">{record.nickName}</Descriptions.Item>
          <Descriptions.Item label="操作模块">{record.module}</Descriptions.Item>
          <Descriptions.Item label="操作类型">
            {record.operateType}
            {isSensitiveOperLog(record) && (
              <Tag color="error" style={{ marginLeft: 8 }}>
                敏感操作
              </Tag>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="请求接口">{record.requestUrl}</Descriptions.Item>
          <Descriptions.Item label="请求方法">{record.requestMethod}</Descriptions.Item>
          <Descriptions.Item label="操作状态">
            <Tag color={success ? 'success' : 'error'}>{success ? '成功' : '失败'}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="耗时">{formatCostTime(record.costTime)}</Descriptions.Item>
          <Descriptions.Item label="操作 IP">{record.operateIp}</Descriptions.Item>
          <Descriptions.Item label="操作时间">{record.operateTime}</Descriptions.Item>
          <Descriptions.Item label="请求参数">
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              {record.requestParams ?? '—'}
            </pre>
          </Descriptions.Item>
          <Descriptions.Item label="响应信息">{record.responseMsg ?? '—'}</Descriptions.Item>
        </Descriptions>
      )}
    </Modal>
  );
}
