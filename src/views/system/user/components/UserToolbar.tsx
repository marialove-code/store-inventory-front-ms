import { Button, Input, Typography } from 'antd';
import { SearchOutlined, ReloadOutlined, DeleteOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

const { Text } = Typography;

interface UserToolbarProps {
  keyword: string;
  selectedCount: number;
  canBatchDelete: boolean;
  onKeywordChange: (keyword: string) => void;
  onSearch: () => void;
  onReset: () => void;
  onBatchDelete: () => void;
}

export function UserToolbar({
  keyword,
  selectedCount,
  canBatchDelete,
  onKeywordChange,
  onSearch,
  onReset,
  onBatchDelete,
}: UserToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        placeholder="输入关键词查询"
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
