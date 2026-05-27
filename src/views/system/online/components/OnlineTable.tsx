import { Button, Space, Table } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import type { OnlineUser } from '../types';

interface OnlineTableProps {
  onlineUsers: OnlineUser[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  canForceLogout: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onForceLogout: (tokenKey: string) => void;
}

export function OnlineTable({
  onlineUsers,
  loading,
  pagination,
  canForceLogout,
  onPageChange,
  onForceLogout,
}: OnlineTableProps) {
  const columns = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_: unknown, __: unknown, index: number) =>
        (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '用户名', dataIndex: 'userName', key: 'userName' },
    { title: '昵称', dataIndex: 'nickName', key: 'nickName' },
    { title: '登录IP', dataIndex: 'ipaddr', key: 'ipaddr' },
    { title: '浏览器', dataIndex: 'browser', key: 'browser' },
    { title: '操作系统', dataIndex: 'os', key: 'os' },
    { title: '登录时间', dataIndex: 'loginTime', key: 'loginTime' },
    { title: '过期时间', dataIndex: 'expireTime', key: 'expireTime' },
    { title: 'Token Key', dataIndex: 'tokenKey', key: 'tokenKey', ellipsis: true, width: 200 },
    {
      title: '操作',
      key: 'action',
      fixed: 'right' as const,
      width: 120,
      render: (_: unknown, record: OnlineUser) => (
        <Space size="small">
          {canForceLogout && (
            <Button
              type="link"
              size="small"
              danger
              icon={<LogoutOutlined />}
              onClick={() => onForceLogout(record.tokenKey)}
            >
              强制下线
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <Table<OnlineUser>
      rowKey="tokenKey"
      loading={loading}
      columns={columns}
      dataSource={onlineUsers}
      pagination={{
        ...pagination,
        showSizeChanger: true,
        showTotal: (total) => `共 ${total} 条`,
        onChange: onPageChange,
      }}
      scroll={{ x: 1300 }}
    />
  );
}
