import { Button, DatePicker, Input, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { DeliverSearchParams } from '../types';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface DeliverSearchBarProps {
  searchParams: DeliverSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<DeliverSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function DeliverSearchBar({ searchParams, setSearchParams, onSearch, onReset }: DeliverSearchBarProps) {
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
        onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as DeliverSearchParams['timeRange'] }))}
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
