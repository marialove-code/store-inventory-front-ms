import { Button, Space, Switch, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined } from '@ant-design/icons';
import type { CategoryTreeNode, ProductCategory } from '../types';

interface CategoryTableProps {
  treeData: CategoryTreeNode[];
  loading: boolean;
  expandedRowKeys: string[];
  selectedRowKeys: React.Key[];
  statusLoadingId: string;
  canAdd: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canChangeStatus: boolean;
  onExpandedChange: (keys: string[]) => void;
  onSelectionChange: (keys: React.Key[]) => void;
  onAddChild: (parentId: string) => void;
  onEdit: (record: ProductCategory) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: number) => void;
}

export function CategoryTable({
  treeData,
  loading,
  expandedRowKeys,
  selectedRowKeys,
  statusLoadingId,
  canAdd,
  canEdit,
  canDelete,
  canChangeStatus,
  onExpandedChange,
  onSelectionChange,
  onAddChild,
  onEdit,
  onDelete,
  onStatusChange,
}: CategoryTableProps) {
  const columns: ColumnsType<CategoryTreeNode> = [
    { title: '分类名称', dataIndex: 'categoryName', key: 'categoryName', width: 220 },
    { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st: number, record) =>
        canChangeStatus ? (
          <Switch
            checked={st === 1}
            loading={statusLoadingId === record.id}
            checkedChildren="启用"
            unCheckedChildren="禁用"
            onChange={(val) => onStatusChange(record.id, val ? 1 : 0)}
          />
        ) : (
          <span>{st === 1 ? '启用' : '禁用'}</span>
        ),
    },
    {
      title: '备注',
      dataIndex: 'remark',
      key: 'remark',
      ellipsis: true,
      render: (v: string) => v || '-',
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
      width: 240,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {canAdd && (
            <Button type="link" size="small" onClick={() => onAddChild(record.id)}>
              新增子级
            </Button>
          )}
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
    <Table<CategoryTreeNode>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={treeData}
      pagination={false}
      scroll={{ x: 1100 }}
      rowSelection={{ selectedRowKeys, onChange: onSelectionChange }}
      expandable={{
        expandedRowKeys,
        onExpandedRowsChange: (keys) => onExpandedChange(keys as string[]),
      }}
    />
  );
}
