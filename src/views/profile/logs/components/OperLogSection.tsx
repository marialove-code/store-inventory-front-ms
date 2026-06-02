import { Button, Card, DatePicker, Select, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ExportOutlined, EyeOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import { MODULE_OPTIONS, OPERATE_TYPE_OPTIONS } from '../../shared/mockData';
import type { OperLogItem, OperLogSearchParams } from '../../shared/types';
import styles from '../../shared/styles.module.css';

const { RangePicker } = DatePicker;

interface OperLogSectionProps {
  list: OperLogItem[];
  searchParams: OperLogSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<OperLogSearchParams>>;
  exportLoading: boolean;
  onExport: () => void;
  onViewDetail: (record: OperLogItem) => void;
}

export function OperLogSection({
  list,
  searchParams,
  setSearchParams,
  exportLoading,
  onExport,
  onViewDetail,
}: OperLogSectionProps) {
  const columns: ColumnsType<OperLogItem> = [
    { title: '操作时间', dataIndex: 'operateTime', key: 'operateTime', width: 170 },
    { title: '操作模块', dataIndex: 'module', key: 'module', width: 110 },
    { title: '请求接口', dataIndex: 'requestUrl', key: 'requestUrl', ellipsis: true },
    { title: '请求方式', dataIndex: 'requestMethod', key: 'requestMethod', width: 100 },
    { title: '操作类型', dataIndex: 'operateType', key: 'operateType', width: 90 },
    {
      title: '操作结果',
      dataIndex: 'operateResult',
      key: 'operateResult',
      width: 100,
      render: (r: string) => (
        <Tag color={r === 'SUCCESS' ? 'success' : 'error'}>{r === 'SUCCESS' ? '成功' : '失败'}</Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onViewDetail(record)}>
            查看详情
          </Button>
        </Space>
      ),
    },
  ];

  const handleReset = () =>
    setSearchParams({ timeRange: null, module: undefined, operateType: undefined });

  return (
    <Card title="操作日志" bordered={false} className={`${styles.pageCard} ${styles.section}`}>
      <div className={styles.searchBarRow}>
        <div className={styles.searchBar}>
          <RangePicker
            className={styles.searchDateRange}
            placeholder={['开始日期', '结束日期']}
            value={searchParams.timeRange}
            onChange={(v) => setSearchParams((p) => ({ ...p, timeRange: v as OperLogSearchParams['timeRange'] }))}
          />
          <Select
            className={styles.searchSelect}
            placeholder="操作模块"
            allowClear
            options={MODULE_OPTIONS}
            value={searchParams.module}
            onChange={(v) => setSearchParams((p) => ({ ...p, module: v }))}
          />
          <Select
            className={styles.searchSelect}
            placeholder="操作类型"
            allowClear
            options={OPERATE_TYPE_OPTIONS}
            value={searchParams.operateType}
            onChange={(v) => setSearchParams((p) => ({ ...p, operateType: v }))}
          />
          <Space>
            <Button type="primary" icon={<SearchOutlined />} onClick={() => setSearchParams((p) => ({ ...p }))}>
              查询
            </Button>
            <Button icon={<ReloadOutlined />} onClick={handleReset}>
              重置
            </Button>
          </Space>
        </div>
        <div className={styles.toolbar}>
          <Button icon={<ExportOutlined />} loading={exportLoading} onClick={onExport}>
            导出数据
          </Button>
        </div>
      </div>
      <Table<OperLogItem>
        rowKey="id"
        columns={columns}
        dataSource={list}
        size="middle"
        scroll={{ x: 1100 }}
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t) => `共 ${t} 条` }}
      />
    </Card>
  );
}
