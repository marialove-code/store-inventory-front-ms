import { Button, DatePicker, Input, Select } from 'antd';
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import { OPER_LOG_STATUS_OPTIONS } from '../constants';
import type { OperLogSearchParams } from '../types';
import styles from '../styles.module.css';

const { RangePicker } = DatePicker;
const { Option } = Select;

interface OperLogSearchBarProps {
  searchParams: OperLogSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<OperLogSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
  /** 我的日志：隐藏操作人账号 */
  hideUserSearch?: boolean;
}

export function OperLogSearchBar({
  searchParams,
  setSearchParams,
  onSearch,
  onReset,
  hideUserSearch = false,
}: OperLogSearchBarProps) {
  return (
    <div className={styles.searchBar}>
      {!hideUserSearch && (
        <Input
          className={styles.searchInput}
          placeholder="操作人账号"
          allowClear
          value={searchParams.username}
          onChange={(e) => setSearchParams((p) => ({ ...p, username: e.target.value }))}
          onPressEnter={onSearch}
        />
      )}
      <Input
        className={styles.searchInput}
        placeholder="操作模块"
        allowClear
        value={searchParams.title}
        onChange={(e) => setSearchParams((p) => ({ ...p, title: e.target.value }))}
        onPressEnter={onSearch}
      />
      <Input
        className={styles.searchInput}
        placeholder="操作类型"
        allowClear
        value={searchParams.operationType}
        onChange={(e) => setSearchParams((p) => ({ ...p, operationType: e.target.value }))}
        onPressEnter={onSearch}
      />
      <Select
        className={styles.searchSelect}
        placeholder="操作状态"
        allowClear
        value={searchParams.operateStatus}
        onChange={(val) => setSearchParams((p) => ({ ...p, operateStatus: val }))}
      >
        {OPER_LOG_STATUS_OPTIONS.map((opt) => (
          <Option key={opt.value} value={opt.value}>
            {opt.label}
          </Option>
        ))}
      </Select>
      <RangePicker
        className={styles.searchDateRange}
        placeholder={['开始时间', '结束时间']}
        value={searchParams.timeRange}
        onChange={(v) =>
          setSearchParams((p) => ({
            ...p,
            timeRange: v as OperLogSearchParams['timeRange'],
          }))
        }
      />
      <Button type="primary" icon={<SearchOutlined />} onClick={onSearch}>
        查询
      </Button>
      <Button icon={<ReloadOutlined />} onClick={onReset}>
        重置
      </Button>
    </div>
  );
}
