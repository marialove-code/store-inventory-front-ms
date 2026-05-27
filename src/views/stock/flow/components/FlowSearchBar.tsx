import { Button, DatePicker, Input, Select, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { StockFlowSearchParams } from '../types';
import { OPERATE_TYPE_OPTIONS } from '../../shared/constants';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface FlowSearchBarProps {
  searchParams: StockFlowSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<StockFlowSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function FlowSearchBar({ searchParams, setSearchParams, onSearch, onReset }: FlowSearchBarProps) {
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
      <Select
        className={styles.searchSelect}
        placeholder="操作类型"
        allowClear
        options={OPERATE_TYPE_OPTIONS}
        value={searchParams.operateType}
        onChange={(v) => setSearchParams((p) => ({ ...p, operateType: v }))}
      />
      <RangePicker
        className={styles.searchDateRange}
        value={searchParams.timeRange}
        onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as StockFlowSearchParams['timeRange'] }))}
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
