import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import styles from '../../shared/styles.module.css';

interface OutboundToolbarProps {
  canAdd: boolean;
  onAdd: () => void;
}

export function OutboundToolbar({ canAdd, onAdd }: OutboundToolbarProps) {
  if (!canAdd) return null;
  return (
    <div className={styles.toolbar}>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
        新增出库
      </Button>
    </div>
  );
}
