import { Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

interface MonitorPageHeaderProps {
  description: string;
  loading?: boolean;
  onRefresh: () => void;
}

export function MonitorPageHeader({ description, loading, onRefresh }: MonitorPageHeaderProps) {
  return (
    <section className={styles.rowSearch}>
      <div className={styles.monitorToolbar}>
        <p className={styles.monitorDesc}>{description}</p>
        <Button type="primary" icon={<ReloadOutlined />} loading={loading} onClick={onRefresh}>
          刷新数据
        </Button>
      </div>
    </section>
  );
}

