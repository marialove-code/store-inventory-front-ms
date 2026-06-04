import { Card, Tag, Typography } from 'antd';
import {
  RightOutlined,
  RollbackOutlined,
  SendOutlined,
  WalletOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { DASHBOARD_CARD_STYLE } from '../constants';
import type { DashboardTodoItem } from '../types';
import styles from '../styles.module.css';

const { Text, Link } = Typography;

const todoIconMap: Record<string, React.ReactNode> = {
  delivery: <SendOutlined />,
  pay: <WalletOutlined />,
  warn: <WarningOutlined />,
  refund: <RollbackOutlined />,
};

interface DashboardTodoPanelProps {
  items: DashboardTodoItem[];
}

export function DashboardTodoPanel({ items }: DashboardTodoPanelProps) {
  const navigate = useNavigate();

  return (
    <Card
      title="待办事项"
      variant="borderless"
      style={DASHBOARD_CARD_STYLE}
      className={`${styles.panelCard} ${styles.todoPanel}`}
    >
      <div className={styles.todoList}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.todoRow}
            onClick={() => navigate(item.path)}
          >
            <div className={styles.todoRowMain}>
              <span className={`${styles.todoRowIcon} ${styles[`todoIcon_${item.icon}`] ?? ''}`}>
                {todoIconMap[item.icon]}
              </span>
              <Text className={styles.todoRowTitle}>{item.title}</Text>
              <Tag color={item.statusColor} bordered={false} className={styles.todoRowTag}>
                {item.statusLabel}
              </Tag>
            </div>
            <div className={styles.todoRowRight}>
              <span className={styles.todoRowCount}>{item.count}</span>
              <RightOutlined className={styles.todoRowArrow} />
            </div>
          </button>
        ))}
      </div>
      <div className={styles.todoFooter}>
        <Link className={styles.todoViewAll} onClick={() => navigate('/order/list')}>
          查看全部
          <RightOutlined />
        </Link>
      </div>
    </Card>
  );
}
