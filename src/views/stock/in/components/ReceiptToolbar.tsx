import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import styles from '../../shared/styles.module.css';

interface ReceiptToolbarProps {
  canAdd: boolean;
  onAdd: () => void;
}

export function ReceiptToolbar({ canAdd, onAdd }: ReceiptToolbarProps) {
  if (!canAdd) return null;
  return (
    <div className={styles.toolbar}>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
        新增入库
      </Button>
    </div>
  );
}
