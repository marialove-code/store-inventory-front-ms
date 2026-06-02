import { Button, Select, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import { TIME_FILTER_OPTIONS } from '../types';
import type { RecordSearchParams } from '../types';
import styles from '../../shared/styles.module.css';

interface RecordSearchBarProps {
  searchParams: RecordSearchParams;
  onSearchParamsChange: (params: RecordSearchParams) => void;
  onSearch: () => void;
  onReset: () => void;
}

export function RecordSearchBar({
  searchParams,
  onSearchParamsChange,
  onSearch,
  onReset,
}: RecordSearchBarProps) {
  return (
    <div className={styles.toolbar}>
      <Select
        className={styles.searchInput}
        value={searchParams.timeFilter}
        options={TIME_FILTER_OPTIONS}
        onChange={(timeFilter) => onSearchParamsChange({ timeFilter })}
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
