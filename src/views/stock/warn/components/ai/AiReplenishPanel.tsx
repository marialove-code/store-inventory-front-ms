import { Alert, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { RobotOutlined } from '@ant-design/icons';
import { mockReplenishAdvice } from '@/mock/ai';
import type { AiReplenishItem } from '@/mock/ai';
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

/** AI 补货建议面板 */
export function AiReplenishPanel() {
  return (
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
            AI 补货建议（演示数据）
          </span>
        }
        description="根据库存水位与近7天销量 mock 计算，仅供参考，不会触发真实采购单。"
      />
      <Table
        className={styles.aiTable}
        rowKey="id"
        size="small"
        pagination={false}
        columns={columns}
        dataSource={mockReplenishAdvice}
      />
    </div>
  );
}

export default AiReplenishPanel;
