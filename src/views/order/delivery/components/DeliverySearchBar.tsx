import { Button, DatePicker, Input, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { DeliverySearchParams } from '../types';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface DeliverySearchBarProps {
  searchParams: DeliverySearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<DeliverySearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function DeliverySearchBar({ searchParams, setSearchParams, onSearch, onReset }: DeliverySearchBarProps) {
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
      <RangePicker
        className={styles.searchDateRange}
        value={searchParams.timeRange}
        onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as DeliverySearchParams['timeRange'] }))}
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
