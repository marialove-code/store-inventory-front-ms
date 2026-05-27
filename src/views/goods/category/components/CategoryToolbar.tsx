import { Button, Input, Typography } from 'antd';
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  DeleteOutlined,
  CheckOutlined,
  StopOutlined,
} from '@ant-design/icons';
import styles from '../styles.module.css';

const { Text } = Typography;

interface CategoryToolbarProps {
  keyword: string;
  selectedCount: number;
  canAdd: boolean;
  canBatchDelete: boolean;
  canBatchStatus: boolean;
  onKeywordChange: (v: string) => void;
  onSearch: () => void;
  onReset: () => void;
  onAdd: () => void;
  onBatchDelete: () => void;
  onBatchEnable: () => void;
  onBatchDisable: () => void;
}

export function CategoryToolbar(props: CategoryToolbarProps) {
  const {
    keyword,
    selectedCount,
    canAdd,
    canBatchDelete,
    canBatchStatus,
    onKeywordChange,
    onSearch,
    onReset,
    onAdd,
    onBatchDelete,
    onBatchEnable,
    onBatchDisable,
  } = props;

  return (
    <div className={styles.toolbar}>
      <Input
        className={styles.searchInput}
        placeholder="分类名称"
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
      {canAdd && (
        <Button type="primary" icon={<PlusOutlined />} onClick={() => onAdd()}>
          新增分类
        </Button>
      )}
      {canBatchDelete && (
        <Button
          type="primary"
          danger
          icon={<DeleteOutlined />}
          disabled={selectedCount === 0}
          onClick={onBatchDelete}
        >
          批量删除
        </Button>
      )}
      {canBatchStatus && (
        <>
          <Button icon={<CheckOutlined />} disabled={selectedCount === 0} onClick={onBatchEnable}>
            批量启用
          </Button>
          <Button icon={<StopOutlined />} disabled={selectedCount === 0} onClick={onBatchDisable}>
            批量禁用
          </Button>
        </>
      )}
      {selectedCount > 0 && <Text type="secondary">已选 {selectedCount} 项</Text>}
    </div>
  );
}
