import { Button, Space, Switch, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { UserOutlined } from '@ant-design/icons';
import type { User } from '../types';

interface UserTableProps {
  users: User[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  selectedRowKeys: React.Key[];
  canEdit: boolean;
  canDelete: boolean;
  canAssign: boolean;
  canResetPwd: boolean;
  canChangeStatus: boolean;
  onSelectionChange: (keys: React.Key[]) => void;
  onPageChange: (page: number, pageSize: number) => void;
  onEdit: (record: User) => void;
  onDelete: (id: string) => void;
  onResetPwd: (id: string) => void;
  onOpenRoleModal: (userId: string) => void;
  onStatusChange: (id: string, status: number) => void;
}

export function UserTable({
  users,
  loading,
  pagination,
  selectedRowKeys,
  canEdit,
  canDelete,
  canAssign,
  canResetPwd,
  canChangeStatus,
  onSelectionChange,
  onPageChange,
  onEdit,
  onDelete,
  onResetPwd,
  onOpenRoleModal,
  onStatusChange,
}: UserTableProps) {
  const columns: ColumnsType<User> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '用户名', dataIndex: 'userName', key: 'userName' },
    { title: '昵称', dataIndex: 'nickName', key: 'nickName' },
    { title: '年龄', dataIndex: 'age', key: 'age', width: 80 },
    {
      title: '性别',
      dataIndex: 'sex',
      key: 'sex',
      width: 80,
      render: (s: number) => {
        const sexMap: Record<number, string> = { 0: '女', 1: '男', 2: '未知' };
        return sexMap[s] || '未知';
      },
    },
    { title: '手机号', dataIndex: 'phone', key: 'phone' },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st, record) =>
        canChangeStatus ? (
          <Switch
            checked={st === 1}
            onChange={(val) => onStatusChange(record.id, val ? 1 : 0)}
            checkedChildren="正常"
            unCheckedChildren="禁用"
          />
        ) : (
          <span>{st === 1 ? '正常' : '禁用'}</span>
        ),
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      width: 380,
      render: (_, record) => (
        <Space size="small">
          {canEdit && (
            <Button type="link" size="small" onClick={() => onEdit(record)}>
              编辑
            </Button>
          )}
          {canResetPwd && (
            <Button type="link" size="small" onClick={() => onResetPwd(record.id)}>
              重置密码
            </Button>
          )}
          {canAssign && (
            <Button
              type="link"
              size="small"
              icon={<UserOutlined />}
              onClick={() => onOpenRoleModal(record.id)}
            >
              分配角色
            </Button>
          )}
          {canDelete && (
            <Button type="link" size="small" danger onClick={() => onDelete(record.id)}>
              删除
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <Table<User>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={users}
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        showTotal: (total) => `共 ${total} 条`,
        onChange: onPageChange,
      }}
      scroll={{ x: 1000 }}
      rowSelection={{
        selectedRowKeys,
        onChange: onSelectionChange,
      }}
    />
  );
}
