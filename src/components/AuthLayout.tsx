import { Card, Typography, Space } from 'antd';
import type { ReactNode } from 'react';

const { Title, Text } = Typography;

type AuthLayoutProps = {
  /** 卡片主标题 */
  title: string;
  /** 副标题（可选） */
  subtitle?: string;
  children: ReactNode;
};

/**
 * 认证页通用布局：后台系统常见的居中卡片 + 品牌区。
 */
export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        // 深蓝渐变背景，贴近 Ant Design Pro 登录视觉
        background: 'linear-gradient(145deg, #001529 0%, #003a8c 42%, #1677ff 100%)',
      }}
    >
      <div style={{ width: 440, maxWidth: '100%' }}>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <div style={{ textAlign: 'center', color: '#fff' }}>
            <Title level={2} style={{ color: '#fff', marginBottom: 8 }}>
              门店库存管理系统
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.85)' }}>安全登录 · 数据可视 · 高效协同</Text>
          </div>
          <Card
            bordered={false}
            style={{
              borderRadius: 12,
              boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
            }}
          >
            <Space direction="vertical" size={4} style={{ width: '100%', marginBottom: 20 }}>
              <Title level={4} style={{ margin: 0, textAlign: 'center' }}>
                {title}
              </Title>
              {subtitle ? (
                <Text type="secondary" style={{ display: 'block', textAlign: 'center' }}>
                  {subtitle}
                </Text>
              ) : null}
            </Space>
            {children}
          </Card>
        </Space>
      </div>
    </div>
  );
}
