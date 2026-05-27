import { Button, DatePicker, Input, Select, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { RefundSearchParams } from '../types';
import { REFUND_STATUS_OPTIONS } from '../../shared/constants';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface RefundSearchBarProps {
  searchParams: RefundSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<RefundSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function RefundSearchBar({ searchParams, setSearchParams, onSearch, onReset }: RefundSearchBarProps) {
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
      <Select
        className={styles.searchSelect}
        placeholder="退款状态"
        allowClear
        options={REFUND_STATUS_OPTIONS}
        value={searchParams.refundStatus}
        onChange={(v) => setSearchParams((p) => ({ ...p, refundStatus: v }))}
      />
      <RangePicker
        className={styles.searchDateRange}
        value={searchParams.timeRange}
        onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as RefundSearchParams['timeRange'] }))}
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
