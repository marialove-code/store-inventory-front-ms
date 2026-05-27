import { Descriptions, Modal, Tag } from 'antd';
import type { SystemLoginLogItem } from '../types';
import { isAbnormalLogin } from '../utils';

interface LoginLogDetailModalProps {
  open: boolean;
  record: SystemLoginLogItem | null;
  onClose: () => void;
}

export function LoginLogDetailModal({ open, record, onClose }: LoginLogDetailModalProps) {
  return (
    <Modal title="登录日志详情" open={open} onCancel={onClose} footer={null} width={560} destroyOnClose>
      {record && (
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="用户账号">{record.userName}</Descriptions.Item>
          <Descriptions.Item label="用户昵称">{record.nickName}</Descriptions.Item>
          <Descriptions.Item label="登录IP">{record.loginIp}</Descriptions.Item>
          <Descriptions.Item label="登录地点">{record.loginAddress}</Descriptions.Item>
          <Descriptions.Item label="浏览器/设备">{record.deviceInfo}</Descriptions.Item>
          <Descriptions.Item label="登录状态">
            <Tag color={record.loginStatus === 'SUCCESS' ? 'success' : 'error'}>
              {record.loginStatus === 'SUCCESS' ? '成功' : '失败'}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="失败原因">{record.failReason ?? '—'}</Descriptions.Item>
          <Descriptions.Item label="登录时间">{record.loginTime}</Descriptions.Item>
          <Descriptions.Item label="异常登录">
            {isAbnormalLogin(record) ? (
              <Tag color="error">是（已高亮标记）</Tag>
            ) : (
              <Tag color="default">否</Tag>
            )}
          </Descriptions.Item>
        </Descriptions>
      )}
    </Modal>
  );
}
