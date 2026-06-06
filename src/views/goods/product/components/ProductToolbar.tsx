import React from 'react';
import { Button, Tag, Tooltip, Typography } from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  UploadOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import { PRODUCT_IMPORT_EXPORT_ENABLED } from '../constants';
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
      <Tooltip title={PRODUCT_IMPORT_EXPORT_ENABLED ? undefined : '导入功能待开发'}>
        <span className={styles.pendingBtnWrap}>
          <Button
            icon={<UploadOutlined />}
            disabled={!PRODUCT_IMPORT_EXPORT_ENABLED}
            onClick={onImportOpen}
          >
            批量导入
            {!PRODUCT_IMPORT_EXPORT_ENABLED && (
              <Tag bordered={false} className={styles.pendingTag}>
                待开发
              </Tag>
            )}
          </Button>
        </span>
      </Tooltip>
    )}
    {canExport && (
      <Tooltip title={PRODUCT_IMPORT_EXPORT_ENABLED ? undefined : '导出功能待开发'}>
        <span className={styles.pendingBtnWrap}>
          <Button
            icon={<DownloadOutlined />}
            loading={exportLoading}
            disabled={!PRODUCT_IMPORT_EXPORT_ENABLED}
            onClick={onExport}
          >
            导出{selectedCount > 0 ? `（已选 ${selectedCount}）` : '（全部）'}
            {!PRODUCT_IMPORT_EXPORT_ENABLED && (
              <Tag bordered={false} className={styles.pendingTag}>
                待开发
              </Tag>
            )}
          </Button>
        </span>
      </Tooltip>
    )}
    {selectedCount > 0 && <Text type="secondary">已选 {selectedCount} 项</Text>}
  </div>
);

export default ProductToolbar;
