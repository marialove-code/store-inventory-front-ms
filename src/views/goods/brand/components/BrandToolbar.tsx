import { Button, Input, Typography } from 'antd';
import { SearchOutlined, ReloadOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

const { Text } = Typography;

interface BrandToolbarProps {
  keyword: string;
  selectedCount: number;
  canAdd: boolean;
  canBatchDelete: boolean;
  onKeywordChange: (keyword: string) => void;
  onSearch: () => void;
  onReset: () => void;
  onAdd: () => void;
  onBatchDelete: () => void;
}

export function BrandToolbar({
  keyword,
  selectedCount,
  canAdd,
  canBatchDelete,
  onKeywordChange,
  onSearch,
  onReset,
  onAdd,
  onBatchDelete,
}: BrandToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        placeholder="品牌名称/编码（模糊搜索）"
        allowClear
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        onPressEnter={onSearch}
      />
      <Button type="primary" icon={<SearchOutlined />} onClick={onSearch}>
        搜索
      </Button>
      <Button icon={<ReloadOutlined />} onClick={onReset}>
        重置
      </Button>
      {canAdd && (
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          新增品牌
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
      {selectedCount > 0 && <Text type="secondary">已选 {selectedCount} 项</Text>}
    </div>
  );
}
