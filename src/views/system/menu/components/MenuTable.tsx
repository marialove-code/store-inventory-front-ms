import { Button, Space, Switch, Table } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import type { MenuTreeNode } from '../types';

interface MenuTableProps {
  treeData: MenuTreeNode[];
  loading: boolean;
  statusLoadingId: string;
  expandedRowKeys: string[];
  canEdit: boolean;
  canDelete: boolean;
  canChangeStatus: boolean;
  onExpandedRowsChange: (keys: string[]) => void;
  onEdit: (record: MenuTreeNode) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: number) => void;
}

export function MenuTable({
  treeData,
  loading,
  statusLoadingId,
  expandedRowKeys,
  canEdit,
  canDelete,
  canChangeStatus,
  onExpandedRowsChange,
  onEdit,
  onDelete,
  onStatusChange,
}: MenuTableProps) {
  const columns = [
    { title: '菜单名称', dataIndex: 'permName', key: 'permName', width: 220 },
    { title: '图标', dataIndex: 'icon', key: 'icon', width: 80, render: (i: string) => i || '-' },
    {
      title: '路由地址',
      dataIndex: 'path',
      key: 'path',
      width: 180,
      render: (p: string) => p || '-',
    },
    {
      title: '组件路径',
      dataIndex: 'component',
      key: 'component',
      width: 220,
      render: (c: string) => c || '-',
    },
    {
      title: '权限标识',
      dataIndex: 'permCode',
      key: 'permCode',
      width: 200,
      render: (code: string) => code || '-',
    },
    {
      title: '类型',
      dataIndex: 'permType',
      key: 'permType',
      width: 100,
      render: (t: string) => ({ M: '目录', C: '菜单', F: '按钮' }[t] || t),
    },
    { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st: number, record: MenuTreeNode) =>
        canChangeStatus ? (
          <Switch
            checked={st === 1}
            loading={statusLoadingId === record.id}
            onChange={(val) => onStatusChange(record.id, val ? 1 : 0)}
            checkedChildren="正常"
            unCheckedChildren="禁用"
          />
        ) : (
          <span>{st === 1 ? '正常' : '禁用'}</span>
        ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180,
      render: (t: string) => t || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right' as const,
      render: (_: unknown, record: MenuTreeNode) => (
        <Space size="small">
          {canEdit && (
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(record)}>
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
    <Table<MenuTreeNode>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={treeData}
      pagination={false}
      scroll={{ x: 1500 }}
      expandable={{
        expandedRowKeys,
        onExpandedRowsChange: (keys) => onExpandedRowsChange(keys as string[]),
      }}
    />
  );
}
