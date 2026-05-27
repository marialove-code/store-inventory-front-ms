import React from 'react';
import { Button, Typography } from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  UploadOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import styles from '../styles.module.css';

const { Text } = Typography;

export interface ProductToolbarProps {
  canAdd: boolean;
  canBatchDelete: boolean;
  canBatchShelf: boolean;
  canImport: boolean;
  canExport: boolean;
  selectedCount: number;
  exportLoading: boolean;
  onAdd: () => void;
  onBatchDelete: () => void;
  onBatchShelf: (shelfStatus: number) => void;
  onImportOpen: () => void;
  onExport: () => void;
}

const ProductToolbar: React.FC<ProductToolbarProps> = ({
  canAdd,
  canBatchDelete,
  canBatchShelf,
  canImport,
  canExport,
  selectedCount,
  exportLoading,
  onAdd,
  onBatchDelete,
  onBatchShelf,
  onImportOpen,
  onExport,
}) => (
  <div className={styles.toolbar}>
    {canAdd && (
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
        新增商品
      </Button>
    )}
    {canBatchDelete && (
      <Button
        type="primary"
        danger
        icon={<DeleteOutlined />}
        disabled={selectedCount === 0}
        onClick={onBatchDelete}
      >
        批量删除
      </Button>
    )}
    {canBatchShelf && (
      <>
        <Button
          icon={<ArrowUpOutlined />}
          disabled={selectedCount === 0}
          onClick={() => onBatchShelf(1)}
        >
          批量上架
        </Button>
        <Button
          icon={<ArrowDownOutlined />}
          disabled={selectedCount === 0}
          onClick={() => onBatchShelf(0)}
        >
          批量下架
        </Button>
      </>
    )}
    {canImport && (
      <Button icon={<UploadOutlined />} onClick={onImportOpen}>
        批量导入
      </Button>
    )}
    {canExport && (
      <Button icon={<DownloadOutlined />} loading={exportLoading} onClick={onExport}>
        导出{selectedCount > 0 ? `（已选 ${selectedCount}）` : '（全部）'}
      </Button>
    )}
    {selectedCount > 0 && <Text type="secondary">已选 {selectedCount} 项</Text>}
  </div>
);

export default ProductToolbar;
