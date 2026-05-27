import { Button, DatePicker, Input, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { StockOutboundSearchParams } from '../types';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface OutboundSearchBarProps {
  searchParams: StockOutboundSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<StockOutboundSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function OutboundSearchBar({ searchParams, setSearchParams, onSearch, onReset }: OutboundSearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <Input
        className={styles.searchInput}
        placeholder="出库单号"
        allowClear
        value={searchParams.outboundNo}
        onChange={(e) => setSearchParams((p) => ({ ...p, outboundNo: e.target.value }))}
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
        onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as StockOutboundSearchParams['timeRange'] }))}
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
