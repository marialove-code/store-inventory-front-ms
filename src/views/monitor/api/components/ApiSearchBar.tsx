import { Button, DatePicker, Input, Select, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { ApiMonitorSearchParams } from '../types';
import { API_STATUS_OPTIONS } from '../../shared/constants';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface ApiSearchBarProps {
  searchParams: ApiMonitorSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<ApiMonitorSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function ApiSearchBar({ searchParams, setSearchParams, onSearch, onReset }: ApiSearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <Input
        className={styles.searchInput}
        placeholder="接口路径 apiPath"
        allowClear
        value={searchParams.apiPath}
        onChange={(e) => setSearchParams((p) => ({ ...p, apiPath: e.target.value }))}
        onPressEnter={onSearch}
      />
      <Select
        className={styles.searchSelect}
        placeholder="状态 status"
        allowClear
        options={API_STATUS_OPTIONS}
        value={searchParams.status}
        onChange={(v) => setSearchParams((p) => ({ ...p, status: v }))}
      />
      <RangePicker
        className={styles.searchDateRange}
        value={searchParams.timeRange}
        onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as ApiMonitorSearchParams['timeRange'] }))}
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
