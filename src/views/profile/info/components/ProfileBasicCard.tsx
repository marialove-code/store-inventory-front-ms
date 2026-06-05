import { useEffect, useState, type CSSProperties } from 'react';
import { Avatar, Card, Tag, Typography } from 'antd';
import { EditOutlined, UserOutlined } from '@ant-design/icons';
import { DASHBOARD_CARD_STYLE } from '@/views/dashboard/constants';
import type { ProfileBasicInfo } from '../../shared/types';
import { getProfileAvatarSrc, maskEmail, maskPhone } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

/** 淡蓝渐变底色（覆盖 DASHBOARD_CARD_STYLE 默认背景，避免被内联样式盖住） */
const BASIC_INFO_CARD_STYLE: CSSProperties = {
  ...DASHBOARD_CARD_STYLE,
  background: 'linear-gradient(180deg, #f0f7ff 0%, #ffffff 100%)',
};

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

const FIELD_LABEL_ICONS: Record<string, string> = {
  登录账号: '👤',
  昵称: '💬',
  邮箱: '📩',
  手机号: '📱',
  所属角色: '👑',
  创建时间: '🕒',
  最后登录: '⏱',
  账号状态: '✅',
  年龄: '🎂',
};

function renderSexValue(sex: string) {
  const raw = String(sex ?? '').trim();
  const upper = raw.toUpperCase();

  if (raw === '男' || raw === '1' || upper === 'M') {
    return <span className={styles.basicSexMale}>♂</span>;
  }
  if (raw === '女' || raw === '2' || upper === 'F') {
    return <span className={styles.basicSexFemale}>♀</span>;
  }
  return '未知';
}

function InfoField({
  label,
  value,
  align = 'start',
}: {
  label: string;
  value: React.ReactNode;
  align?: FieldAlign;
}) {
  const labelIcon = FIELD_LABEL_ICONS[label];

  return (
    <div className={`${styles.basicField} ${styles[`basicFieldAlign_${align}`]}`}>
      <span className={styles.basicLabel}>
        {labelIcon ? <span className={styles.basicLabelIcon}>{labelIcon}</span> : null}
        <span>{label}</span>
      </span>
      <span className={styles.basicValue}>{value}</span>
    </div>
  );
}

export function ProfileBasicCard({ basicInfo, onEdit }: ProfileBasicCardProps) {
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);
  const avatarSrc = getProfileAvatarSrc(basicInfo.avatar);
  const showAvatarImage = Boolean(avatarSrc) && !avatarLoadFailed;

  useEffect(() => {
    setAvatarLoadFailed(false);
  }, [basicInfo.avatar]);

  const statusMeta = statusMap[basicInfo.accountStatus] || {
    text: basicInfo.accountStatus,
    color: 'default',
  };

  return (
    <Card
      title="基础信息"
      variant="borderless"
      style={BASIC_INFO_CARD_STYLE}
      className={styles.basicPanel}
    >
      <div className={styles.basicMain}>
        <div className={styles.avatarBlock}>
          <Avatar
            className={styles.basicAvatar}
            src={showAvatarImage ? avatarSrc : undefined}
            icon={<UserOutlined />}
            onError={() => setAvatarLoadFailed(true)}
          />
        </div>

        <div className={styles.basicGrid}>
          <InfoField
            label="昵称"
            value={<span className={styles.basicUsernameText}>{basicInfo.username}</span>}
          />
          <InfoField label="登录账号" value={basicInfo.account} align="center" />
          <InfoField label="手机号" value={maskPhone(basicInfo.phone)} align="end" />

          <InfoField label="邮箱" value={maskEmail(basicInfo.email)} />
          <InfoField label="所属角色" value={basicInfo.roleName} align="center" />
          <InfoField
            label="账号状态"
            value={<Tag color={statusMeta.color}>{statusMeta.text}</Tag>}
            align="end"
          />

          <InfoField label="创建时间" value={basicInfo.createTime} />
          <InfoField label="最后登录" value={basicInfo.lastLoginTime} align="center" />
          <div className={styles.basicGridPlaceholder} aria-hidden />

          <InfoField label="性别" value={renderSexValue(basicInfo.sex)} />
          <InfoField label="年龄" value={basicInfo.age} align="center" />
          <Typography.Link className={styles.basicEditLink} onClick={onEdit}>
            <EditOutlined />
            修改信息
          </Typography.Link>
        </div>
      </div>
    </Card>
  );
}
