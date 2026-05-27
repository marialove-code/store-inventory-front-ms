import { Button, DatePicker, Input, Select, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { OrderSearchParams } from '../types';
import { ORDER_STATUS_OPTIONS } from '../../shared/constants';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface OrderSearchBarProps {
  searchParams: OrderSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<OrderSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function OrderSearchBar({ searchParams, setSearchParams, onSearch, onReset }: OrderSearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <Input
        className={styles.searchInput}
        placeholder="订单号"
        allowClear
        value={searchParams.orderNo}
        onChange={(e) => setSearchParams((p) => ({ ...p, orderNo: e.target.value }))}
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
      <Select
        className={styles.searchSelect}
        placeholder="订单状态"
        allowClear
        options={ORDER_STATUS_OPTIONS}
        value={searchParams.orderStatus}
        onChange={(v) => setSearchParams((p) => ({ ...p, orderStatus: v }))}
      />
      <RangePicker
        className={styles.searchDateRange}
        value={searchParams.timeRange}
        onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as OrderSearchParams['timeRange'] }))}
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
