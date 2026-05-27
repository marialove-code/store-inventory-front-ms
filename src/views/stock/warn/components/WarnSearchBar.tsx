import { Button, Input, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { StockWarnSearchParams } from '../types';
import styles from '../../shared/styles.module.css';

interface WarnSearchBarProps {
  searchParams: StockWarnSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<StockWarnSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function WarnSearchBar({ searchParams, setSearchParams, onSearch, onReset }: WarnSearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <Input
        className={styles.searchInput}
        placeholder="商品名称"
        allowClear
        value={searchParams.goodsName}
        onChange={(e) => setSearchParams((p) => ({ ...p, goodsName: e.target.value }))}
        onPressEnter={onSearch}
      />
      <Space>
        <Button type="primary" icon={<SearchOutlined />} onClick={onSearch}>
          查询
        </Button>
        <Button icon={<ReloadOutlined />} onClick={onReset}>
          重置
        </Button>
      </Space>
    </div>
  );
}
