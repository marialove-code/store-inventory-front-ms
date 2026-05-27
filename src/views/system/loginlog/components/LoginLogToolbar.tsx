import { Button } from 'antd';
import { DeleteOutlined, ExportOutlined, ReloadOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

interface LoginLogToolbarProps {
  exportLoading: boolean;
  onExport: () => void;
  onClear: () => void;
  onRefresh: () => void;
}

export function LoginLogToolbar({
  exportLoading,
  onExport,
  onClear,
  onRefresh,
}: LoginLogToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Button type="primary" icon={<ExportOutlined />} loading={exportLoading} onClick={onExport}>
        导出 Excel
      </Button>
      <Button danger icon={<DeleteOutlined />} onClick={onClear}>
        清空日志
      </Button>
      <Button icon={<ReloadOutlined />} onClick={onRefresh}>
        刷新
      </Button>
    </div>
  );
}
