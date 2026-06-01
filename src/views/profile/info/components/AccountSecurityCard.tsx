import { Button, Card } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import { DASHBOARD_CARD_STYLE } from '@/views/dashboard/constants';
import dashboardStyles from '@/views/dashboard/styles.module.css';
import type { ProfileSecurityInfo } from '../../shared/types';
import styles from '../../shared/styles.module.css';

interface AccountSecurityCardProps {
  securityInfo: ProfileSecurityInfo;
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

export function AccountSecurityCard({ securityInfo, onLogoutAll }: AccountSecurityCardProps) {
  return (
    <Card
      title="账号安全"
      variant="borderless"
      style={DASHBOARD_CARD_STYLE}
      className={`${dashboardStyles.panelCard} ${styles.securityPanel}`}
    >
      <div className={styles.securityBody}>
        <div className={styles.securityList}>
          <SecurityRow label="令牌状态" value={securityInfo.tokenStatus} />
          <SecurityRow label="JWT 剩余有效期" value={securityInfo.jwtExpireTime} />
          <SecurityRow label="在线设备数" value={`${securityInfo.onlineDeviceCount} 台`} />
          <SecurityRow label="最近登录 IP" value={securityInfo.recentLoginIp} />
          <SecurityRow label="登录地点" value={securityInfo.loginAddress} />
        </div>
        <div className={styles.securityActions}>
          <Button
            size="small"
            icon={<LogoutOutlined />}
            className={styles.profileOutlineBtnDanger}
            onClick={onLogoutAll}
          >
            一键下线全部设备
          </Button>
        </div>
      </div>
    </Card>
  );
}
