import { Button, Input, Typography } from 'antd';
import { SearchOutlined, ReloadOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

const { Text } = Typography;

interface RoleToolbarProps {
  keyword: string;
  selectedCount: number;
  canAdd: boolean;
  canBatchDelete: boolean;
  batchDeleteDisabled: boolean;
  onKeywordChange: (keyword: string) => void;
  onSearch: () => void;
  onReset: () => void;
  onAdd: () => void;
  onBatchDelete: () => void;
}

export function RoleToolbar({
  keyword,
  selectedCount,
  canAdd,
  canBatchDelete,
  batchDeleteDisabled,
  onKeywordChange,
  onSearch,
  onReset,
  onAdd,
  onBatchDelete,
}: RoleToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        placeholder="输入角色名称/编码查询"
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
          新增角色
        </Button>
      )}
      {canBatchDelete && (
        <Button
          type="primary"
          danger
          icon={<DeleteOutlined />}
          disabled={batchDeleteDisabled}
          onClick={onBatchDelete}
        >
          批量删除
        </Button>
      )}
      {selectedCount > 0 && <Text type="secondary">已选 {selectedCount} 项</Text>}
    </div>
  );
}
