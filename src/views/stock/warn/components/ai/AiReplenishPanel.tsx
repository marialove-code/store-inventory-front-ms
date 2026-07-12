import { Alert, Spin, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { RobotOutlined } from '@ant-design/icons';
import type { AiReplenishItem } from '@/api/types/ai';
import { useAiReplenish } from '../../hooks/useAiReplenish';
import styles from './styles.module.css';

const riskMap = {
  high: { color: 'error', label: '高' },
  medium: { color: 'warning', label: '中' },
  low: { color: 'default', label: '低' },
} as const;

const columns: ColumnsType<AiReplenishItem> = [
  {
    title: '商品',
    dataIndex: 'productName',
    key: 'productName',
  },
  {
    title: '当前库存',
    dataIndex: 'currentStock',
    key: 'currentStock',
    width: 100,
  },
  {
    title: '建议采购量',
    dataIndex: 'suggestQty',
    key: 'suggestQty',
    width: 110,
    render: (qty: number) => <strong style={{ color: '#1e5eff' }}>{qty}</strong>,
  },
  {
    title: '风险等级',
    dataIndex: 'riskLevel',
    key: 'riskLevel',
    width: 100,
    render: (level: AiReplenishItem['riskLevel']) => {
      const meta = riskMap[level];
      return <Tag color={meta.color}>{meta.label}</Tag>;
    },
  },
  {
    title: 'AI 建议原因',
    dataIndex: 'reason',
    key: 'reason',
    ellipsis: true,
  },
];

/** AI 补货建议面板（真实接口） */
export function AiReplenishPanel() {
  const { loading, items } = useAiReplenish();

  return (
    <Spin spinning={loading}>
      <div className={styles.aiPanel}>
        <Alert
          type="info"
          showIcon
          icon={<RobotOutlined />}
          message={
            <span>
              <Tag color="processing" style={{ marginRight: 8 }}>
                AI推荐
              </Tag>
              AI 补货建议（基于真实低库存数据）
            </span>
          }
          description="数量来自库存表与预警阈值计算，原因可由大模型润色。仅供参考，不会自动创建采购单。"
        />
        <Table
          className={styles.aiTable}
          rowKey="id"
          size="small"
          pagination={false}
          columns={columns}
          dataSource={items}
          locale={{ emptyText: '暂无低于安全库存的商品' }}
        />
      </div>
    </Spin>
  );
}

export default AiReplenishPanel;
