import { Button, Input } from 'antd';
import { SearchOutlined, ReloadOutlined, PlusOutlined } from '@ant-design/icons';
import type { ProductSearchParams } from '../types';
import styles from '../../shared/styles.module.css';

interface ProductToolbarProps {
  searchParams: ProductSearchParams;
  onSearchParamsChange: (params: ProductSearchParams) => void;
  onSearch: () => void;
  onReset: () => void;
  onAdd: () => void;
}

export function ProductToolbar({
  searchParams,
  onSearchParamsChange,
  onSearch,
  onReset,
  onAdd,
}: ProductToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        placeholder="商品名称"
        allowClear
        value={searchParams.keyword}
        onChange={(e) => onSearchParamsChange({ keyword: e.target.value })}
        onPressEnter={onSearch}
      />
      <Button type="primary" icon={<SearchOutlined />} onClick={onSearch}>
        搜索
      </Button>
      <Button icon={<ReloadOutlined />} onClick={onReset}>
        重置
      </Button>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
        新增商品
      </Button>
    </div>
  );
}
