import { Button, Input } from 'antd';
import { SearchOutlined, ReloadOutlined, PlusOutlined } from '@ant-design/icons';
import styles from '../../shared/elderStyles.module.css';

interface ProductToolbarProps {
  keyword: string;
  onKeywordChange: (value: string) => void;
  onSearch: () => void;
  onReset: () => void;
  onAdd: () => void;
}

export function ProductToolbar({
  keyword,
  onKeywordChange,
  onSearch,
  onReset,
  onAdd,
}: ProductToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        size="large"
        placeholder="商品名称"
        allowClear
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        onPressEnter={onSearch}
      />
      <Button type="primary" size="large" icon={<SearchOutlined />} onClick={onSearch}>
        搜索
      </Button>
      <Button size="large" icon={<ReloadOutlined />} onClick={onReset}>
        重置
      </Button>
      <Button type="primary" size="large" icon={<PlusOutlined />} onClick={onAdd}>
        新增商品
      </Button>
    </div>
  );
}
