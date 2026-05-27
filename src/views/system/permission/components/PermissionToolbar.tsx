import { Button, Input, Select } from 'antd';
import { SearchOutlined, ReloadOutlined, PlusOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

const { Option } = Select;

interface PermissionToolbarProps {
  keyword: string;
  permType?: string;
  status?: number;
  canAdd: boolean;
  onKeywordChange: (keyword: string) => void;
  onPermTypeChange: (permType?: string) => void;
  onStatusChange: (status?: number) => void;
  onSearch: () => void;
  onReset: () => void;
  onAdd: () => void;
}

export function PermissionToolbar({
  keyword,
  permType,
  status,
  canAdd,
  onKeywordChange,
  onPermTypeChange,
  onStatusChange,
  onSearch,
  onReset,
  onAdd,
}: PermissionToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        placeholder="输入权限名称查询"
        allowClear
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        onPressEnter={onSearch}
      />
      <Select
        className={styles.filterSelect}
        placeholder="请选择类型"
        allowClear
        value={permType}
        onChange={onPermTypeChange}
      >
        <Option value="M">目录</Option>
        <Option value="C">菜单</Option>
        <Option value="F">按钮</Option>
      </Select>
      <Select
        className={styles.filterSelect}
        placeholder="请选择状态"
        allowClear
        value={status}
        onChange={onStatusChange}
      >
        <Option value={1}>正常</Option>
        <Option value={0}>禁用</Option>
      </Select>
      <Button type="primary" icon={<SearchOutlined />} onClick={onSearch}>
        搜索
      </Button>
      <Button icon={<ReloadOutlined />} onClick={onReset}>
        重置
      </Button>
      {canAdd && (
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          新增权限
        </Button>
      )}
    </div>
  );
}
