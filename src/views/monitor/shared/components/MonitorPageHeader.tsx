import { Button, Typography } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

interface MonitorPageHeaderProps {
  title: string;
  loading?: boolean;
  onRefresh: () => void;
}

export function MonitorPageHeader({ title, loading, onRefresh }: MonitorPageHeaderProps) {
  return (
    <div className={styles.pageHeader}>
      <Typography.Title level={5} className={styles.pageTitle}>
        {title}
      </Typography.Title>
      <Button type="primary" icon={<ReloadOutlined />} loading={loading} onClick={onRefresh}>
        刷新数据
      </Button>
    </div>
  );
}
