import { Avatar, Button, Card, Descriptions, Tag, Upload } from 'antd';
import { EditOutlined, UploadOutlined, UserOutlined } from '@ant-design/icons';
import { SAAS_CARD_STYLE } from '@/constants';
import type { ProfileBasicInfo } from '../../shared/types';
import { maskEmail, maskPhone } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

interface ProfileBasicCardProps {
  basicInfo: ProfileBasicInfo;
  onEdit: () => void;
  beforeAvatarUpload: Parameters<typeof Upload>[0]['beforeUpload'];
}

const statusMap: Record<string, { text: string; color: string }> = {
  NORMAL: { text: '正常', color: 'success' },
  DISABLED: { text: '停用', color: 'error' },
  LOCKED: { text: '锁定', color: 'warning' },
};

export function ProfileBasicCard({ basicInfo, onEdit, beforeAvatarUpload }: ProfileBasicCardProps) {
  const statusMeta = statusMap[basicInfo.accountStatus] || {
    text: basicInfo.accountStatus,
    color: 'default',
  };

  return (
    <Card title="基础信息" variant="borderless" style={SAAS_CARD_STYLE} className={`${styles.section} ${styles.basicCard}`}>
      <div className={styles.basicMain}>
        <div className={styles.avatarBlock}>
          <Avatar size={96} src={basicInfo.avatar || undefined} icon={<UserOutlined />} />
          <Upload showUploadList={false} beforeUpload={beforeAvatarUpload} accept="image/*">
            <Button icon={<UploadOutlined />} size="small">
              上传头像
            </Button>
          </Upload>
        </div>

        <div className={styles.infoGrid}>
          <Descriptions column={{ xs: 1, sm: 2, md: 3 }} size="small">
            <Descriptions.Item label="用户昵称">{basicInfo.username}</Descriptions.Item>
            <Descriptions.Item label="登录账号">{basicInfo.account}</Descriptions.Item>
            <Descriptions.Item label="手机号">{maskPhone(basicInfo.phone)}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{maskEmail(basicInfo.email)}</Descriptions.Item>
            <Descriptions.Item label="所属角色">{basicInfo.roleName}</Descriptions.Item>
            <Descriptions.Item label="账号状态">
              <Tag color={statusMeta.color}>{statusMeta.text}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="账号创建时间">{basicInfo.createTime}</Descriptions.Item>
            <Descriptions.Item label="最后登录时间" span={2}>
              {basicInfo.lastLoginTime}
            </Descriptions.Item>
          </Descriptions>
        </div>

        <div className={styles.infoActions}>
          <Button type="primary" icon={<EditOutlined />} onClick={onEdit}>
            编辑信息
          </Button>
        </div>
      </div>
    </Card>
  );
}
