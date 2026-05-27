import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import styles from '../../shared/styles.module.css';

interface OrderToolbarProps {
  canAdd: boolean;
  onAdd: () => void;
}

export function OrderToolbar({ canAdd, onAdd }: OrderToolbarProps) {
  if (!canAdd) return null;
  return (
    <div className={styles.toolbar}>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
        新建订单
      </Button>
    </div>
  );
}
