import { Card, Empty } from 'antd';

type Props = { title: string };

/**
 * 侧栏业务模块占位页（仅展示，后续可替换为真实业务）
 */
export default function ModulePlaceholderPage({ title }: Props) {
  return (
    <Card
      style={{
        borderRadius: 12,
        boxShadow: '0 1px 4px rgba(15, 25, 45, 0.06)',
        minHeight: 360,
        border: '1px solid rgba(230, 235, 242, 0.95)',
      }}
      styles={{ body: { padding: 48 } }}
    >
      <Empty description={`「${title}」模块开发中`} />
    </Card>
  );
}
