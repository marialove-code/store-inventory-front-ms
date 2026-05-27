import { Button, Space, Switch, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined } from '@ant-design/icons';
import type { Permission } from '../types';

interface PermissionTableProps {
  permissions: Permission[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  statusLoadingId: string;
  canEdit: boolean;
  canDelete: boolean;
  canChangeStatus: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onEdit: (record: Permission) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: number) => void;
}

export function PermissionTable({
  permissions,
  loading,
  pagination,
  statusLoadingId,
  canEdit,
  canDelete,
  canChangeStatus,
  onPageChange,
  onEdit,
  onDelete,
  onStatusChange,
}: PermissionTableProps) {
  const columns: ColumnsType<Permission> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '权限名称', dataIndex: 'permName', key: 'permName' },
    {
      title: '类型',
      dataIndex: 'permType',
      key: 'permType',
      width: 80,
      render: (type) => {
        const map: Record<string, string> = { M: '目录', C: '菜单', F: '按钮' };
        return map[type] || type;
      },
    },
    { title: '路由地址', dataIndex: 'path', key: 'path' },
    { title: '组件路径', dataIndex: 'component', key: 'component' },
    { title: '权限标识', dataIndex: 'permCode', key: 'permCode' },
    { title: '排序', dataIndex: 'sort', key: 'sort', width: 60 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (st, record) =>
        canChangeStatus ? (
          <Switch
            checked={st === 1}
            loading={statusLoadingId === record.id}
            checkedChildren="正常"
            unCheckedChildren="禁用"
            onChange={(val) => onStatusChange(record.id, val ? 1 : 0)}
          />
        ) : (
          <span>{st === 1 ? '正常' : '禁用'}</span>
        ),
    },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {canEdit && (
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
            >
              编辑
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
    <Table<Permission>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={permissions}
      scroll={{ x: 1200 }}
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        showTotal: (total) => `共 ${total} 条`,
        onChange: onPageChange,
      }}
    />
  );
}
