import { Button, Card, Space } from 'antd';
import { KeyOutlined, LogoutOutlined } from '@ant-design/icons';
import { SAAS_CARD_STYLE } from '@/constants';
import type { ProfileSecurityInfo } from '../../shared/types';
import styles from '../../shared/styles.module.css';

interface AccountSecurityCardProps {
  securityInfo: ProfileSecurityInfo;
  onChangePassword: () => void;
  onLogoutAll: () => void;
}

function SecurityRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className={styles.securityItem}>
      <span className={styles.securityLabel}>{label}</span>
      <span className={styles.securityValue}>{value}</span>
    </div>
  );
}

export function AccountSecurityCard({
  securityInfo,
  onChangePassword,
  onLogoutAll,
}: AccountSecurityCardProps) {
  return (
    <Card title="账号安全" variant="borderless" style={SAAS_CARD_STYLE}>
      <SecurityRow label="令牌状态" value={securityInfo.tokenStatus} />
      <SecurityRow label="JWT 剩余有效期" value={securityInfo.jwtExpireTime} />
      <SecurityRow label="在线设备数" value={`${securityInfo.onlineDeviceCount} 台`} />
      <SecurityRow label="最近登录 IP" value={securityInfo.recentLoginIp} />
      <SecurityRow label="登录地点" value={securityInfo.loginAddress} />
      <Space style={{ marginTop: 'auto', paddingTop: 16 }} wrap>
        <Button type="primary" icon={<KeyOutlined />} onClick={onChangePassword}>
          修改密码
        </Button>
        <Button danger icon={<LogoutOutlined />} onClick={onLogoutAll}>
          一键下线全部设备
        </Button>
      </Space>
    </Card>
  );
}
