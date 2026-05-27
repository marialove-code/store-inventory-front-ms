import { Card, Col, Row, Statistic } from 'antd';
import {
  ClockCircleOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  LoginOutlined,
} from '@ant-design/icons';
import { SAAS_CARD_STYLE } from '@/constants';
import type { ProfileWorkbenchStats } from '../../shared/types';
import styles from '../../shared/styles.module.css';

interface ProfileStatCardsProps {
  stats: ProfileWorkbenchStats;
}

export function ProfileStatCards({ stats }: ProfileStatCardsProps) {
  const items = [
    {
      title: '今日登录次数',
      value: stats.todayLoginCount,
      icon: <LoginOutlined style={{ color: '#1E5EFF' }} />,
    },
    {
      title: '系统当前在线人数',
      value: stats.onlineUserCount,
      icon: <TeamOutlined style={{ color: '#52c41a' }} />,
    },
    {
      title: '已拥有权限总数',
      value: stats.permissionTotal,
      icon: <SafetyCertificateOutlined style={{ color: '#722ed1' }} />,
    },
    {
      title: '系统运行时长',
      value: stats.systemRunTime,
      icon: <ClockCircleOutlined style={{ color: '#fa8c16' }} />,
    },
  ];

  return (
    <Row gutter={[16, 16]} className={styles.section}>
      {items.map((item) => (
        <Col xs={24} sm={12} lg={6} key={item.title}>
          <Card variant="borderless" style={SAAS_CARD_STYLE} className={styles.statCard}>
            <Statistic title={item.title} value={item.value} prefix={item.icon} />
          </Card>
        </Col>
      ))}
    </Row>
  );
}
