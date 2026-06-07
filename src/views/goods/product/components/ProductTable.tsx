import React from 'react';
import { Button, Image, Space, Table, Tag } from 'antd';
import type { ColumnsType, TableProps } from 'antd/es/table';
import { EditOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import type { Product } from '../types';
import { formatMoney, calcGrossMargin, getProductImageList } from '../utils';
import { resolveUploadUrls } from '@/utils/common';
import styles from '../styles.module.css';

export interface ProductTableProps {
  products: Product[];
  loading: boolean;
  selectedRowKeys: React.Key[];
  onSelectionChange: (keys: React.Key[]) => void;
  pagination: { current: number; pageSize: number; total: number };
  onTableChange: TableProps<Product>['onChange'];
  canEdit: boolean;
  canShelf: boolean;
  canDelete: boolean;
  shelfLoadingId: string;
  onEdit: (record: Product) => void;
  onShelfChange: (id: string, shelfStatus: number) => void;
  onDelete: (id: string) => void;
}

const ProductTable: React.FC<ProductTableProps> = ({
  products,
  loading,
  selectedRowKeys,
  onSelectionChange,
  pagination,
  onTableChange,
  canEdit,
  canShelf,
  canDelete,
  shelfLoadingId,
  onEdit,
  onShelfChange,
  onDelete,
}) => {
  const columns: ColumnsType<Product> = [
    {
      title: '商品图片',
      dataIndex: 'mainImage',
      key: 'mainImage',
      width: 88,
      fixed: 'left',
      render: (_, record) => {
        const imageList = resolveUploadUrls(getProductImageList(record));
        if (imageList.length === 0) return '-';
        return (
          <Image.PreviewGroup items={imageList}>
            <Image
              src={imageList[0]}
              width={48}
              height={48}
              className={styles.productImage}
            />
          </Image.PreviewGroup>
        );
      },
    },
    {
      title: '商品名称',
      dataIndex: 'productName',
      key: 'productName',
      width: 160,
      fixed: 'left',
      ellipsis: true,
    },
    {
      title: '规格型号',
      dataIndex: 'specModel',
      key: 'specModel',
      width: 120,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '商品编码',
      dataIndex: 'productCode',
      key: 'productCode',
      width: 120,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '商品分类',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 120,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '商品品牌',
      dataIndex: 'brandName',
      key: 'brandName',
      width: 100,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '供应商',
      dataIndex: 'supplierName',
      key: 'supplierName',
      width: 120,
      ellipsis: true,
      onHeaderCell: () => ({ style: { whiteSpace: 'nowrap' } }),
      render: (v) => v || '-',
    },
    {
      title: '单位',
      dataIndex: 'unit',
      key: 'unit',
      width: 64,
      render: (v) => v || '-',
    },
    {
      title: '进货价',
      dataIndex: 'costPrice',
      key: 'costPrice',
      width: 120,
      sorter: true,
      render: (v: number) => formatMoney(v),
    },
    {
      title: '售价',
      dataIndex: 'salePrice',
      key: 'salePrice',
      width: 100,
      sorter: true,
      render: (v: number) => formatMoney(v),
    },
    {
      title: '毛利率',
      key: 'grossMargin',
      width: 88,
      render: (_, record) => calcGrossMargin(record.costPrice, record.salePrice),
    },
    {
      title: '当前库存',
      dataIndex: 'stock',
      key: 'stock',
      width: 96,
      sorter: true,
      render: (stock: number | undefined, record) => {
        const qty = stock ?? 0;
        const warn = record.stockWarn;
        const isLow = warn != null && qty <= warn;
        return (
          <Space size={4}>
            <span className={isLow ? styles.lowStock : undefined}>{qty}</span>
            {isLow && <Tag color="error">低</Tag>}
          </Space>
        );
      },
    },
    {
      title: '库存预警',
      dataIndex: 'stockWarn',
      key: 'stockWarn',
      width: 96,
      render: (warn: number | undefined, record) => {
        if (warn == null) return '-';
        const qty = record.stock ?? 0;
        return qty <= warn ? <Tag color="warning">预警</Tag> : <span>{warn}</span>;
      },
    },
    {
      title: '橱窗位置',
      dataIndex: 'showcasePosition',
      key: 'showcasePosition',
      width: 100,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '上下架状态',
      dataIndex: 'shelfStatus',
      key: 'shelfStatus',
      width: 108,
      render: (st: number) =>
        st === 1 ? <Tag color="success">已上架</Tag> : <Tag color="default">已下架</Tag>,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 170,
    },
    {
      title: '操作',
      key: 'action',
      width: 280,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small" wrap>
          {canEdit && (
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(record)}>
              编辑
            </Button>
          )}
          {canShelf && (
            <Button
              type="link"
              size="small"
              loading={shelfLoadingId === record.id}
              icon={record.shelfStatus === 1 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
              onClick={() => onShelfChange(record.id, record.shelfStatus === 1 ? 0 : 1)}
            >
              {record.shelfStatus === 1 ? '下架' : '上架'}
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
    <Table<Product>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={products}
      scroll={{ x: 2200 }}
      onChange={onTableChange}
      rowSelection={{
        selectedRowKeys,
        onChange: (keys) => onSelectionChange(keys),
      }}
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        showTotal: (total) => `共 ${total} 条`,
      }}
    />
  );
};

export default ProductTable;
