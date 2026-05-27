import { Button, DatePicker, Input, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { StockReceiptSearchParams } from '../types';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface ReceiptSearchBarProps {
  searchParams: StockReceiptSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<StockReceiptSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function ReceiptSearchBar({ searchParams, setSearchParams, onSearch, onReset }: ReceiptSearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <Input
        className={styles.searchInput}
        placeholder="入库单号"
        allowClear
        value={searchParams.receiptNo}
        onChange={(e) => setSearchParams((p) => ({ ...p, receiptNo: e.target.value }))}
        onPressEnter={onSearch}
      />
      <Input
        className={styles.searchInput}
        placeholder="商品名称"
        allowClear
        value={searchParams.goodsName}
        onChange={(e) => setSearchParams((p) => ({ ...p, goodsName: e.target.value }))}
        onPressEnter={onSearch}
      />
      <RangePicker
        className={styles.searchDateRange}
        value={searchParams.timeRange}
        onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as StockReceiptSearchParams['timeRange'] }))}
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
