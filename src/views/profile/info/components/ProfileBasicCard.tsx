import { Avatar, Card, Tag, Typography } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { DASHBOARD_CARD_STYLE } from '@/views/dashboard/constants';
import type { ProfileBasicInfo } from '../../shared/types';
import { maskEmail, maskPhone, resolveProfileAvatar } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

interface ProfileBasicCardProps {
  basicInfo: ProfileBasicInfo;
  onEdit: () => void;
}

const statusMap: Record<string, { text: string; color: string }> = {
  NORMAL: { text: '正常', color: 'success' },
  DISABLED: { text: '停用', color: 'error' },
  LOCKED: { text: '锁定', color: 'warning' },
};

type FieldAlign = 'start' | 'center' | 'end';

function InfoField({
  label,
  value,
  align = 'start',
}: {
  label: string;
  value: React.ReactNode;
  align?: FieldAlign;
}) {
  return (
    <div className={`${styles.basicField} ${styles[`basicFieldAlign_${align}`]}`}>
      <span className={styles.basicLabel}>{label}</span>
      <span className={styles.basicValue}>{value}</span>
    </div>
  );
}

export function ProfileBasicCard({ basicInfo, onEdit }: ProfileBasicCardProps) {
  const statusMeta = statusMap[basicInfo.accountStatus] || {
    text: basicInfo.accountStatus,
    color: 'default',
  };

  return (
    <Card
      title="基础信息"
      variant="borderless"
      style={DASHBOARD_CARD_STYLE}
      className={styles.basicPanel}
    >
      <div className={styles.basicMain}>
        <div className={`${styles.basicCol} ${styles.basicColLeft}`}>
          <div className={styles.avatarBlock}>
            <Avatar src={resolveProfileAvatar(basicInfo.avatar)} />
          </div>
          <div className={styles.basicUserMeta}>
            <div className={styles.basicUsername}>{basicInfo.username}</div>
            <InfoField label="邮箱" value={maskEmail(basicInfo.email)} />
            <InfoField label="创建时间" value={basicInfo.createTime} />
          </div>
        </div>

        <div className={`${styles.basicCol} ${styles.basicColMid}`}>
          <InfoField label="登录账号" value={basicInfo.account} align="center" />
          <InfoField label="所属角色" value={basicInfo.roleName} align="center" />
          <InfoField label="最后登录" value={basicInfo.lastLoginTime} align="center" />
        </div>

        <div className={`${styles.basicCol} ${styles.basicColRight}`}>
          <div className={styles.basicColRightMain}>
            <InfoField label="手机号" value={maskPhone(basicInfo.phone)} align="end" />
            <InfoField
              label="账号状态"
              value={<Tag color={statusMeta.color}>{statusMeta.text}</Tag>}
              align="end"
            />
          </div>
          <Typography.Link className={styles.basicEditLink} onClick={onEdit}>
            <EditOutlined />
            修改信息
          </Typography.Link>
        </div>
      </div>
    </Card>
  );
}
