import { Descriptions, Modal, Tag, Typography } from 'antd';
import type { SystemOperLogItem } from '../types';
import { isSensitiveOperLog } from '../utils';
import styles from '../styles.module.css';

const { Title } = Typography;

interface OperLogDetailModalProps {
  open: boolean;
  record: SystemOperLogItem | null;
  onClose: () => void;
}

function renderText(value?: string) {
  return value?.trim() ? value : '—';
}

export function OperLogDetailModal({ open, record, onClose }: OperLogDetailModalProps) {
  const success = record?.operateStatus === 'SUCCESS';

  return (
    <Modal title="操作日志详情" open={open} onCancel={onClose} footer={null} width={680} destroyOnClose>
      {record && (
        <div className={styles.detailBody}>
          <Title level={5} className={styles.detailSectionTitle}>
            基础信息
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="操作人账号">{record.username}</Descriptions.Item>
            <Descriptions.Item label="操作模块">{record.title}</Descriptions.Item>
            <Descriptions.Item label="操作类型">
              {record.operationType}
              {isSensitiveOperLog(record) && (
                <Tag color="error" style={{ marginLeft: 8 }}>
                  敏感操作
                </Tag>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="操作状态">
              <Tag color={success ? 'success' : 'error'}>{success ? '成功' : '失败'}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="操作时间">{record.createTime}</Descriptions.Item>
          </Descriptions>

          <Title level={5} className={styles.detailSectionTitle}>
            请求信息
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="请求方法">{record.requestMethod}</Descriptions.Item>
            <Descriptions.Item label="请求接口">{record.requestUri}</Descriptions.Item>
            <Descriptions.Item label="请求参数">
              <pre className={styles.preBlock}>{renderText(record.requestParams)}</pre>
            </Descriptions.Item>
          </Descriptions>

          <Title level={5} className={styles.detailSectionTitle}>
            网络与设备
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="客户端IP">{record.ipAddress}</Descriptions.Item>
            <Descriptions.Item label="浏览器">{renderText(record.browser)}</Descriptions.Item>
            <Descriptions.Item label="操作系统">{renderText(record.operatingSystem)}</Descriptions.Item>
          </Descriptions>

          <Title level={5} className={styles.detailSectionTitle}>
            异常信息
          </Title>
          <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
            <Descriptions.Item label="异常信息">
              {record.errorMessage ? (
                <span className={styles.errorText}>{record.errorMessage}</span>
              ) : (
                '—'
              )}
            </Descriptions.Item>
          </Descriptions>

          {record.updateTime ? (
            <>
              <Title level={5} className={styles.detailSectionTitle}>
                其他信息
              </Title>
              <Descriptions column={1} bordered size="small" className={styles.detailBlock}>
                <Descriptions.Item label="更新时间">{record.updateTime}</Descriptions.Item>
              </Descriptions>
            </>
          ) : null}
        </div>
      )}
    </Modal>
  );
}
