import { Button, Input } from 'antd';
import { SearchOutlined, ReloadOutlined, PlusOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

interface MenuToolbarProps {
  keyword: string;
  canAdd: boolean;
  onKeywordChange: (keyword: string) => void;
  onSearch: () => void;
  onReset: () => void;
  onAdd: () => void;
}

export function MenuToolbar({
  keyword,
  canAdd,
  onKeywordChange,
  onSearch,
  onReset,
  onAdd,
}: MenuToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        placeholder="菜单名称"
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
          新增菜单
        </Button>
      )}
    </div>
  );
}
