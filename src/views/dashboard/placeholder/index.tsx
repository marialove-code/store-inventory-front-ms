import { Card, Empty } from 'antd';
import styles from './styles.module.css';

type Props = { title: string };

/**
 * 侧栏业务模块占位页（仅展示，后续可替换为真实业务）
 */
export default function ModulePlaceholderPage({ title }: Props) {
  return (
    <Card className={styles.card} classNames={{ body: styles.cardBody }}>
      <Empty description={`「${title}」模块开发中`} />
    </Card>
  );
}
