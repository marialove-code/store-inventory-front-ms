import { Button } from 'antd';
import { ExportOutlined, ReloadOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

interface OperLogToolbarProps {
  exportLoading: boolean;
  canExport: boolean;
  onExport: () => void;
  onRefresh: () => void;
}

export function OperLogToolbar({ exportLoading, canExport, onExport, onRefresh }: OperLogToolbarProps) {
  return (
    <div className={styles.toolbar}>
      {canExport && (
        <Button type="primary" icon={<ExportOutlined />} loading={exportLoading} onClick={onExport}>
          导出 Excel
        </Button>
      )}
      <Button icon={<ReloadOutlined />} onClick={onRefresh}>
        刷新
      </Button>
    </div>
  );
}
