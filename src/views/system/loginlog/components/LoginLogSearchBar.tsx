import { Button, DatePicker, Input, Select } from 'antd';
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import { LOGIN_STATUS_OPTIONS, LOGIN_TIME_PRESET_OPTIONS } from '../constants';
import type { LoginLogSearchParams } from '../types';
import styles from '../styles.module.css';

const { RangePicker } = DatePicker;
const { Option } = Select;

interface LoginLogSearchBarProps {
  searchParams: LoginLogSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<LoginLogSearchParams>>;
  onSearch: () => void;
  onReset: () => void;
  /** 我的日志：隐藏用户账号、用户昵称 */
  hideUserSearch?: boolean;
}

export function LoginLogSearchBar({
  searchParams,
  setSearchParams,
  onSearch,
  onReset,
  hideUserSearch = false,
}: LoginLogSearchBarProps) {
  return (
    <div className={styles.searchBar}>
      {!hideUserSearch && (
        <>
          <Input
            className={styles.searchInput}
            placeholder="用户账号"
            allowClear
            value={searchParams.userName}
            onChange={(e) => setSearchParams((p) => ({ ...p, userName: e.target.value }))}
            onPressEnter={onSearch}
          />
          <Input
            className={styles.searchInput}
            placeholder="用户昵称"
            allowClear
            value={searchParams.nickName}
            onChange={(e) => setSearchParams((p) => ({ ...p, nickName: e.target.value }))}
            onPressEnter={onSearch}
          />
        </>
      )}
      <Input
        className={styles.searchInput}
        placeholder="登录IP"
        allowClear
        value={searchParams.loginIp}
        onChange={(e) => setSearchParams((p) => ({ ...p, loginIp: e.target.value }))}
        onPressEnter={onSearch}
      />
      <Select
        className={styles.searchSelect}
        placeholder="登录状态"
        allowClear
        value={searchParams.loginStatus}
        onChange={(val) => setSearchParams((p) => ({ ...p, loginStatus: val }))}
      >
        {LOGIN_STATUS_OPTIONS.map((opt) => (
          <Option key={opt.value} value={opt.value}>
            {opt.label}
          </Option>
        ))}
      </Select>
      <Select
        className={styles.searchPreset}
        value={searchParams.timePreset}
        onChange={(val) =>
          setSearchParams((p) => ({
            ...p,
            timePreset: val,
            timeRange: val === 'custom' ? p.timeRange : null,
          }))
        }
      >
        {LOGIN_TIME_PRESET_OPTIONS.map((opt) => (
          <Option key={opt.value} value={opt.value}>
            {opt.label}
          </Option>
        ))}
      </Select>
      {searchParams.timePreset === 'custom' && (
        <RangePicker
          className={styles.searchDateRange}
          placeholder={['开始日期', '结束日期']}
          value={searchParams.timeRange}
          onChange={(v) =>
            setSearchParams((p) => ({
              ...p,
              timeRange: v as LoginLogSearchParams['timeRange'],
            }))
          }
        />
      )}
      <Button type="primary" icon={<SearchOutlined />} onClick={onSearch}>
        查询
      </Button>
      <Button icon={<ReloadOutlined />} onClick={onReset}>
        重置
      </Button>
    </div>
  );
}
