import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Progress, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EyeOutlined } from '@ant-design/icons';
import type { ApiPerfItem } from '@/api';
import { MONITOR_CARD_STYLE } from '../../shared/constants';
import { formatMs } from '../../shared/utils';
import { getApiStatusMeta, getAvgTimeTextColor } from '../utils';
import styles from '../../shared/styles.module.css';

type ApiQuickFilterKey = 'all' | 'normal' | 'slow' | 'error';

const QUICK_FILTERS: { key: ApiQuickFilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'normal', label: '正常' },
  { key: 'slow', label: '缓慢' },
  { key: 'error', label: '异常' },
];

const TIME_BUCKETS = [
  { label: '0-100ms', min: 0, max: 100 },
  { label: '100-300ms', min: 100, max: 300 },
  { label: '300-500ms', min: 300, max: 500 },
  { label: '500ms+', min: 500, max: Infinity },
];

function buildDistribution(list?: ApiPerfItem[]) {
  const safeList = Array.isArray(list) ? list : [];
  const counts = TIME_BUCKETS.map(() => 0);
  safeList.forEach((item) => {
    const idx = TIME_BUCKETS.findIndex((b) => item.avgTime >= b.min && item.avgTime < b.max);
    if (idx >= 0) counts[idx] += item.requestCount;
  });
  const total = counts.reduce((s, n) => s + n, 0) || 1;
  return TIME_BUCKETS.map((b, i) => ({
    label: b.label,
    count: counts[i],
    percent: Math.round((counts[i] / total) * 100),
  }));
}

interface ApiResponseDistributionProps {
  list: ApiPerfItem[];
}

/** 响应时间分布侧栏 */
export function ApiResponseDistribution({ list }: ApiResponseDistributionProps) {
  const distribution = useMemo(() => buildDistribution(list), [list]);

  return (
    <Card title="响应时间分布" variant="borderless" style={MONITOR_CARD_STYLE} className={styles.panelCard}>
      <div className={styles.distributionBody}>
        {distribution.map((item) => (
          <div key={item.label} className={styles.distributionItem}>
            <div className={styles.distributionMeta}>
              <span>{item.label}</span>
              <span>
                {item.count} 次 · {item.percent}%
              </span>
            </div>
            <Progress percent={item.percent} strokeColor="#1E5EFF" showInfo={false} size="small" />
          </div>
        ))}
      </div>
    </Card>
  );
}

interface ApiPerfTableProps {
  list: ApiPerfItem[];
  loading: boolean;
  onViewDetail: (record: ApiPerfItem) => void;
  showDistribution?: boolean;
}

export function ApiPerfTable({ list, loading, onViewDetail, showDistribution = true }: ApiPerfTableProps) {
  const [quickFilter, setQuickFilter] = useState<ApiQuickFilterKey>('all');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 5 });

  const safeList = Array.isArray(list) ? list : [];

  const filteredList = useMemo(() => {
    if (quickFilter === 'all') return safeList;
    const status = quickFilter === 'normal' ? 'NORMAL' : quickFilter === 'slow' ? 'SLOW' : 'ERROR';
    return safeList.filter((item) => item.status === status);
  }, [safeList, quickFilter]);

  useEffect(() => {
    setPagination((p) => ({ ...p, current: 1 }));
  }, [quickFilter, safeList.length]);

  const columns: ColumnsType<ApiPerfItem> = [
    {
      title: '#',
      key: 'index',
      width: 56,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    { title: '接口路径', dataIndex: 'apiPath', key: 'apiPath', ellipsis: true },
    { title: '请求数', dataIndex: 'requestCount', key: 'requestCount', width: 96 },
    { title: '成功数', dataIndex: 'successCount', key: 'successCount', width: 96 },
    { title: '失败数', dataIndex: 'failCount', key: 'failCount', width: 88 },
    {
      title: '平均耗时',
      dataIndex: 'avgTime',
      key: 'avgTime',
      width: 100,
      render: (v: number) => (
        <span style={{ color: getAvgTimeTextColor(v) }}>{formatMs(v)}</span>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: string) => {
        const meta = getApiStatusMeta(status);
        return <Tag color={meta.color}>{meta.text}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 88,
      fixed: 'right',
      render: (_, record) => (
        <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => onViewDetail(record)}>
          详情
        </Button>
      ),
    },
  ];

  return (
    <Card
      title="接口性能统计"
      variant="borderless"
      style={MONITOR_CARD_STYLE}
      className={`${styles.panelCard} ${styles.listPanel}`}
    >
      {showDistribution && <ApiResponseDistribution list={list} />}

      <div className={styles.listPanelBody}>
        <div className={styles.filterTagRow}>
          <span className={styles.filterTagLabel}>快捷筛选：</span>
          {QUICK_FILTERS.map((f) => (
            <Tag.CheckableTag
              key={f.key}
              checked={quickFilter === f.key}
              onChange={() => setQuickFilter(f.key)}
            >
              {f.label}
            </Tag.CheckableTag>
          ))}
        </div>

        <div className={styles.tableWrap}>
          <Table<ApiPerfItem>
            rowKey={(record) => record.id ?? record.apiPath}
            columns={columns}
            dataSource={filteredList}
            loading={loading}
            scroll={{ x: 1100 }}
            pagination={{
              ...pagination,
              pageSize: 5,
              total: filteredList.length,
              showSizeChanger: false,
              showTotal: (t) => `共 ${t} 条`,
              onChange: (current) => setPagination((p) => ({ ...p, current, pageSize: 5 })),
            }}
          />
        </div>
      </div>
    </Card>
  );
}
