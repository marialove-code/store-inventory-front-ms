/** AI 商品自然语言解析结果 */
export interface AiProductParseResult {
  insight: string;
  filters: {
    keyword?: string;
    shelfStatus?: number;
    sortField?: string;
    sortOrder?: 'asc' | 'desc';
  };
  /** 演示用：AI 识别的库存条件（接口不支持时仅展示） */
  stockHint?: string;
}

/** 库存健康度分析 */
export interface AiInventoryHealthData {
  score: number;
  scoreLabel: string;
  highRiskProducts: { name: string; stock: number; warn: number; risk: 'high' | 'medium' }[];
  turnover: { label: string; value: string; trend: 'up' | 'down' | 'flat' }[];
  suggestions: string[];
}

/** 销量预测点 */
export interface AiSalesForecastPoint {
  date: string;
  amount: number;
}

/** 补货建议行 */
export interface AiReplenishItem {
  id: string;
  productName: string;
  currentStock: number;
  suggestQty: number;
  riskLevel: 'high' | 'medium' | 'low';
  reason: string;
}

/** SQL 助手解析 */
export interface AiSqlParseResult {
  sql: string;
  columns: { title: string; dataIndex: string; key: string }[];
  rows: Record<string, string | number>[];
}

/** 运维日志项 */
export interface AiOpsLogItem {
  id: string;
  level: 'error' | 'warn' | 'info';
  service: string;
  message: string;
  time: string;
  analysis: string;
  solution: string;
  risk: 'high' | 'medium' | 'low';
}

/** 客服消息 */
export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  typing?: boolean;
}

export type AiChatFaqKey = 'order' | 'product' | 'stock' | 'permission';
