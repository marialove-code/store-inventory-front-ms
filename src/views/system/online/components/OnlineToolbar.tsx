import { Button, Input } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import styles from '../styles.module.css';

interface OnlineToolbarProps {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
  onSearch: () => void;
  onReset: () => void;
}

export function OnlineToolbar({ keyword, onKeywordChange, onSearch, onReset }: OnlineToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        placeholder="搜索用户名/IP"
        allowClear
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        onPressEnter={onSearch}
      />
      <Button type="primary" icon={<SearchOutlined />} onClick={onSearch}>
        搜索
      </Button>
      <Button icon={<ReloadOutlined />} onClick={onReset}>
        重置
      </Button>
    </div>
  );
}
