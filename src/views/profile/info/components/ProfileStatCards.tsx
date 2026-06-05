import { Card, Col, Row, Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  MobileOutlined,
  RightOutlined,
  SafetyCertificateOutlined,
  StarOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { DASHBOARD_CARD_STYLE } from '@/views/dashboard/constants';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import dashboardStyles from '@/views/dashboard/styles.module.css';
import type {
  LoginLogItem,
  ProfilePermissionInfo,
  ProfileSecurityInfo,
  ProfileWorkbenchStats,
} from '../../shared/types';
import { countMenuTreeLeaves, isAbnormalLogin } from '../../shared/utils';
import styles from '../../shared/styles.module.css';

const { Text, Link } = Typography;

interface ProfileStatCardsProps {
  stats: ProfileWorkbenchStats;
  permissionInfo: ProfilePermissionInfo;
  securityInfo: ProfileSecurityInfo;
}

export function ProfileStatCards({ stats, permissionInfo, securityInfo }: ProfileStatCardsProps) {
  const favoriteMenuCount = countMenuTreeLeaves(permissionInfo.menuTree);

  const items = [
    {
      key: 'roles',
      title: '角色数',
      value: permissionInfo.roleNames.length,
      icon: <TeamOutlined className={`${dashboardStyles.statIcon} ${styles.profileStatIcon}`} />,
    },
    {
      key: 'permissions',
      title: '菜单权限',
      value: stats.permissionTotal,
      icon: (
        <SafetyCertificateOutlined
          className={`${dashboardStyles.statIcon} ${styles.profileStatIcon}`}
          style={{ color: '#722ed1' }}
        />
      ),
    },
    {
      key: 'favorites',
      title: '收藏菜单',
      value: favoriteMenuCount,
      icon: (
        <StarOutlined
          className={`${dashboardStyles.statIcon} ${styles.profileStatIcon}`}
          style={{ color: '#fa8c16' }}
        />
      ),
    },
    {
      key: 'devices',
      title: '在线设备',
      value: securityInfo.onlineDeviceCount,
      icon: (
        <MobileOutlined
          className={`${dashboardStyles.statIcon} ${styles.profileStatIcon}`}
          style={{ color: '#52c41a' }}
        />
      ),
    },
  ];

  return (
    <Row gutter={PAGE_CARD_GUTTER} className={dashboardStyles.gridRow}>
      {items.map((item) => (
        <Col xs={24} sm={12} flex="1 1 0" key={item.key} className={dashboardStyles.gridCol}>
          <Card
            variant="borderless"
            style={DASHBOARD_CARD_STYLE}
            className={`${dashboardStyles.statCard} ${styles.profileStatCard}`}
          >
            <div className={dashboardStyles.statHead}>
              <Text className={dashboardStyles.statTitle}>{item.title}</Text>
              {item.icon}
            </div>
            <div className={dashboardStyles.statValue}>
              <span className={dashboardStyles.statNumber}>{item.value}</span>
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

interface ProfileRecentLoginCardProps {
  list: LoginLogItem[];
}

export function ProfileRecentLoginCard({ list }: ProfileRecentLoginCardProps) {
  const navigate = useNavigate();

  const columns: ColumnsType<LoginLogItem> = [
    { title: '登录时间', dataIndex: 'loginTime', key: 'loginTime', width: '20%' },
    { title: '登录 IP', dataIndex: 'loginIp', key: 'loginIp', width: '16%' },
    {
      title: '设备与浏览器',
      dataIndex: 'deviceInfo',
      key: 'deviceInfo',
      width: '32%',
      ellipsis: { showTitle: true },
    },
    { title: '登录地点', dataIndex: 'loginAddress', key: 'loginAddress', width: '18%' },
    {
      title: '状态',
      dataIndex: 'loginStatus',
      key: 'loginStatus',
      width: '14%',
      render: (status: string) => (
        <Tag color={status === 'SUCCESS' ? 'success' : 'error'} bordered={false}>
          {status === 'SUCCESS' ? '成功' : '异常'}
        </Tag>
      ),
    },
  ];

  return (
    <Card
      title="最近登录记录"
      variant="borderless"
      style={DASHBOARD_CARD_STYLE}
      className={`${dashboardStyles.panelCard} ${styles.recentLoginPanel}`}
    >
      <div className={styles.recentLoginTableWrap}>
        <Table<LoginLogItem>
          rowKey="id"
          columns={columns}
          dataSource={list}
          size="small"
          tableLayout="fixed"
          pagination={false}
          className={styles.recentLoginTable}
          rowClassName={(record) => (isAbnormalLogin(record) ? styles.abnormalRow : '')}
        />
      </div>
      <div className={styles.recentLoginFooter}>
        <Link className={styles.recentLoginViewAll} onClick={() => navigate('/profile/logs')}>
          查看全部
          <RightOutlined />
        </Link>
      </div>
    </Card>
  );
}
