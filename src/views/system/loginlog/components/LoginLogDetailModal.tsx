import { Descriptions, Modal, Tag, Typography } from 'antd';
import type { SystemLoginLogItem } from '../types';
import styles from '../styles.module.css';

const { Title } = Typography;

interface LoginLogDetailModalProps {
  open: boolean;
  record: SystemLoginLogItem | null;
  onClose: () => void;
}

function renderStatusTag(status: SystemLoginLogItem['loginStatus']) {
  return (
    <Tag color={status === 'SUCCESS' ? 'success' : 'error'}>
      {status === 'SUCCESS' ? '成功' : '失败'}
    </Tag>
  );
}

function renderText(value?: string) {
  return value?.trim() ? value : '—';
}

export function LoginLogDetailModal({ open, record, onClose }: LoginLogDetailModalProps) {
  return (
    <Modal title="登录日志详情" open={open} onCancel={onClose} footer={null} width={640} destroyOnClose>
      {record && (
        <div className={styles.detailBody}>
          <Title level={5} className={styles.detailSectionTitle}>
            基础信息
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="用户账号">{record.userName}</Descriptions.Item>
            <Descriptions.Item label="用户昵称">{record.nickName}</Descriptions.Item>
            <Descriptions.Item label="登录状态">{renderStatusTag(record.loginStatus)}</Descriptions.Item>
            <Descriptions.Item label="登录时间">{record.loginTime}</Descriptions.Item>
          </Descriptions>

          <Title level={5} className={styles.detailSectionTitle}>
            网络信息
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="登录IP">{record.loginIp}</Descriptions.Item>
            <Descriptions.Item label="登录地点">{record.loginAddress}</Descriptions.Item>
          </Descriptions>

          <Title level={5} className={styles.detailSectionTitle}>
            设备信息
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="浏览器">{renderText(record.browser)}</Descriptions.Item>
            <Descriptions.Item label="操作系统">{renderText(record.operatingSystem)}</Descriptions.Item>
          </Descriptions>

          <Title level={5} className={styles.detailSectionTitle}>
            失败信息
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="失败原因">
              {record.failReason ? (
                <span className={styles.failReason}>{record.failReason}</span>
              ) : (
                '—'
              )}
            </Descriptions.Item>
          </Descriptions>

          <Title level={5} className={styles.detailSectionTitle}>
            其他信息
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="客户端标识">
              <span className={styles.userAgent}>{renderText(record.userAgent)}</span>
            </Descriptions.Item>
            {record.createdTime ? (
              <Descriptions.Item label="创建时间">{record.createdTime}</Descriptions.Item>
            ) : null}
          </Descriptions>
        </div>
      )}
    </Modal>
  );
}
