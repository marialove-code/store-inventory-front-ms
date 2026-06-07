import { Button, Image, Space, Switch, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined } from '@ant-design/icons';
import type { ProductBrand } from '../types';
import { resolveUploadUrl } from '@/utils/common';

interface BrandTableProps {
  brands: ProductBrand[];
  loading: boolean;
  pagination: { current: number; pageSize: number; total: number };
  selectedRowKeys: React.Key[];
  statusLoadingId: string;
  canEdit: boolean;
  canDelete: boolean;
  canChangeStatus: boolean;
  onSelectionChange: (keys: React.Key[]) => void;
  onPageChange: (page: number, pageSize: number) => void;
  onEdit: (record: ProductBrand) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: number) => void;
}

export function BrandTable({
  brands,
  loading,
  pagination,
  selectedRowKeys,
  statusLoadingId,
  canEdit,
  canDelete,
  canChangeStatus,
  onSelectionChange,
  onPageChange,
  onEdit,
  onDelete,
  onStatusChange,
}: BrandTableProps) {
  const columns: ColumnsType<ProductBrand> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: 'Logo',
      dataIndex: 'logo',
      key: 'logo',
      width: 80,
      render: (url: string) =>
        url ? (
          <Image src={resolveUploadUrl(url)} alt="logo" width={40} height={40} style={{ objectFit: 'contain' }} />
        ) : (
          '-'
        ),
    },
    { title: '品牌名称', dataIndex: 'brandName', key: 'brandName' },
    { title: '品牌编码', dataIndex: 'brandCode', key: 'brandCode', render: (v) => v || '-' },
    { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st, record) =>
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
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right',
      render: (_, record) => (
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
    <Table<ProductBrand>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={brands}
      scroll={{ x: 1000 }}
      rowSelection={{ selectedRowKeys, onChange: onSelectionChange }}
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
