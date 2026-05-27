import { Button } from 'antd';
import { ExportOutlined } from '@ant-design/icons';
import styles from '../../shared/styles.module.css';

interface FlowToolbarProps {
  canExport: boolean;
  exportLoading: boolean;
  onExport: () => void;
}

export function FlowToolbar({ canExport, exportLoading, onExport }: FlowToolbarProps) {
  if (!canExport) return null;
  return (
    <div className={styles.toolbar}>
      <Button icon={<ExportOutlined />} loading={exportLoading} onClick={onExport}>
        导出
      </Button>
    </div>
  );
}
