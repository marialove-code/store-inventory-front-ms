import { Button, Space, Switch, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, SafetyOutlined } from '@ant-design/icons';
import type { Role } from '../types';

interface RoleTableProps {
  roles: Role[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  selectedRowKeys: React.Key[];
  statusLoadingId: string;
  canEdit: boolean;
  canDelete: boolean;
  canChangeStatus: boolean;
  canAssignPerm: boolean;
  isLoginSuperAdmin: boolean;
  isRowDisabled: (roleCode: string) => boolean;
  onSelectionChange: (keys: React.Key[]) => void;
  onPageChange: (page: number, pageSize: number) => void;
  onEdit: (record: Role) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: number) => void;
  onOpenPermModal: (roleId: string) => void;
}

export function RoleTable({
  roles,
  loading,
  pagination,
  selectedRowKeys,
  statusLoadingId,
  canEdit,
  canDelete,
  canChangeStatus,
  canAssignPerm,
  isLoginSuperAdmin,
  isRowDisabled,
  onSelectionChange,
  onPageChange,
  onEdit,
  onDelete,
  onStatusChange,
  onOpenPermModal,
}: RoleTableProps) {
  const columns: ColumnsType<Role> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '角色名称', dataIndex: 'roleName', key: 'roleName' },
    { title: '角色编码', dataIndex: 'roleCode', key: 'roleCode' },
    { title: '备注', dataIndex: 'remark', key: 'remark' },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st, record) => {
        const disabled = isRowDisabled(record.roleCode);
        console.log(
          `【角色页日志】行ID=${record.id}，角色编码=${record.roleCode}，isLoginSuperAdmin=${isLoginSuperAdmin}，disabled=${disabled}`
        );

        return canChangeStatus ? (
          <Switch
            checked={st === 1}
            loading={statusLoadingId === record.id}
            checkedChildren="正常"
            unCheckedChildren="禁用"
            onChange={(val) => onStatusChange(record.id, val ? 1 : 0)}
            disabled={disabled}
          />
        ) : (
          <span>{st === 1 ? '正常' : '禁用'}</span>
        );
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 320,
      fixed: 'right',
      render: (_, record) => {
        const disabled = isRowDisabled(record.roleCode);
        console.log(`【角色页日志】操作列 - 行ID=${record.id}，disabled=${disabled}`);

        return (
          <Space size="small">
            {canEdit && (
              <Button
                type="link"
                size="small"
                icon={<EditOutlined />}
                onClick={() => onEdit(record)}
                disabled={disabled}
              >
                编辑
              </Button>
            )}
            {canAssignPerm && (
              <Button
                type="link"
                size="small"
                icon={<SafetyOutlined />}
                onClick={() => onOpenPermModal(record.id)}
                disabled={disabled}
              >
                分配权限
              </Button>
            )}
            {canDelete && (
              <Button
                type="link"
                size="small"
                danger
                onClick={() => onDelete(record.id)}
                disabled={disabled}
              >
                删除
              </Button>
            )}
          </Space>
        );
      },
    },
  ];

  return (
    <Table<Role>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={roles}
      scroll={{ x: 1000 }}
      rowSelection={{
        selectedRowKeys,
        onChange: onSelectionChange,
      }}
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
