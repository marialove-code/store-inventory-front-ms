import { Button, Input, Select, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { StockListSearchParams } from '../types';
import { STOCK_STATUS_OPTIONS } from '../../shared/constants';
import styles from '../../shared/styles.module.css';

interface StockListSearchBarProps {
  searchParams: StockListSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<StockListSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function StockListSearchBar({
  searchParams,
  setSearchParams,
  onSearch,
  onReset,
}: StockListSearchBarProps) {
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
      <Input
        className={styles.searchInput}
        placeholder="分类"
        allowClear
        value={searchParams.categoryName}
        onChange={(e) => setSearchParams((p) => ({ ...p, categoryName: e.target.value }))}
        onPressEnter={onSearch}
      />
      <Select
        className={styles.searchSelect}
        placeholder="库存状态"
        allowClear
        options={STOCK_STATUS_OPTIONS}
        value={searchParams.stockStatus}
        onChange={(v) => setSearchParams((p) => ({ ...p, stockStatus: v }))}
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
