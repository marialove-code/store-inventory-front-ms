import { Button, DatePicker, Input, Select } from 'antd';
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import {
  OPER_LOG_MODULE_OPTIONS,
  OPER_LOG_STATUS_OPTIONS,
  OPER_LOG_TYPE_OPTIONS,
} from '../constants';
import type { OperLogSearchParams } from '../types';
import styles from '../styles.module.css';

const { RangePicker } = DatePicker;
const { Option } = Select;

interface OperLogSearchBarProps {
  searchParams: OperLogSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<OperLogSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
}

export function OperLogSearchBar({
  searchParams,
  setSearchParams,
  onSearch,
  onReset,
}: OperLogSearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <Input
        className={styles.searchInput}
        placeholder="用户账号"
        allowClear
        value={searchParams.userName}
        onChange={(e) => setSearchParams((p) => ({ ...p, userName: e.target.value }))}
        onPressEnter={onSearch}
      />
      <Select
        className={styles.searchSelect}
        placeholder="操作模块"
        allowClear
        value={searchParams.module}
        onChange={(val) => setSearchParams((p) => ({ ...p, module: val }))}
      >
        {OPER_LOG_MODULE_OPTIONS.map((opt) => (
          <Option key={opt.value} value={opt.value}>
            {opt.label}
          </Option>
        ))}
      </Select>
      <Select
        className={styles.searchSelect}
        placeholder="操作类型"
        allowClear
        value={searchParams.operateType}
        onChange={(val) => setSearchParams((p) => ({ ...p, operateType: val }))}
      >
        {OPER_LOG_TYPE_OPTIONS.map((opt) => (
          <Option key={opt.value} value={opt.value}>
            {opt.label}
          </Option>
        ))}
      </Select>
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
        placeholder={['操作开始', '操作结束']}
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
