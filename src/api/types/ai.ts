/** AI 客服 API 类型 */

/** 客服对话请求 */
export interface AiChatRequest {
  /** 用户本轮输入 */
  message: string;
  /** 多轮会话 ID，首次可不传 */
  sessionId?: string;
}

/** 客服对话响应 */
export interface AiChatResponse {
  sessionId: string;
  reply: string;
}

/** 客服消息（前端 UI 展示用） */
export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  typing?: boolean;
}

/** 客服欢迎语 */
export const AI_CHAT_WELCOME =
  '您好，我是兔子小助手～ 可解答订单、商品、库存与权限等进销存系统操作问题。点击上方快捷问题，或直接输入您想了解的内容。';

/** 客服快捷问题 */
export const AI_CHAT_QUICK_QUESTIONS: { key: string; label: string; query: string }[] = [
  { key: 'order', label: '如何创建订单', query: '如何创建订单？' },
  { key: 'product', label: '如何新增商品', query: '如何新增商品？' },
  { key: 'stock', label: '如何查看库存', query: '如何查看库存？' },
  { key: 'permission', label: '如何分配权限', query: '如何分配权限？' },
];

/** 客服打字机动画：每个字的间隔（毫秒） */
export const AI_CHAT_CHAR_MS = 28;

/** 商品智搜请求 */
export interface AiProductSearchRequest {
  query: string;
}

/** 商品智搜解析结果（与后端 AiProductParseVO 对齐） */
export interface AiProductParseResult {
  insight: string;
  filters: {
    keyword?: string;
    shelfStatus?: number;
    sortField?: string;
    sortOrder?: 'asc' | 'desc';
  };
  /** 库存条件提示（列表接口可能不支持按库存筛） */
  stockHint?: string;
}

/** 商品智搜占位提示（轮播）——条件智搜 V1 */
export const AI_PRODUCT_SEARCH_PLACEHOLDERS = [
  '试试：查询库存低于50的鼠标',
  '试试：查询最近销量高的键盘',
  '试试：查找已下架商品',
  '试试：搜索机油滤芯相关商品',
];

/** 语义智搜 V2 占位提示 */
export const AI_PRODUCT_SEMANTIC_PLACEHOLDERS = [
  '试试：续航久一点的手表',
  '试试：适合出差带的充电宝',
  '试试：降噪耳机',
  '试试：轻薄一点的平板',
];

/** ES 关键词搜索占位提示 */
export const AI_PRODUCT_ES_PLACEHOLDERS = [
  '试试：小米',
  '试试：手表',
  '试试：蓝牙耳机',
  '试试：充电宝',
];

/** 语义智搜 V2 命中条目 */
export interface AiGoodsSemanticHit {
  goodsId: string;
  chunkText: string;
  score?: number;
}

/** 语义智搜 V2 + RAG：TopK 命中 + 推荐说明 */
export interface AiGoodsSemanticSearchResult {
  hits: AiGoodsSemanticHit[];
  ragSummary: string;
}

/** 补货建议条目 */
export interface AiReplenishItem {
  id: string;
  productName: string;
  currentStock: number;
  suggestQty: number;
  riskLevel: 'high' | 'medium' | 'low';
  reason: string;
}

/** SQL 助手结果 */
export interface AiSqlParseResult {
  sql: string;
  columns: { title: string; dataIndex: string; key: string }[];
  rows: Record<string, string | number>[];
}

/** SQL 查询请求 */
export interface AiSqlQueryRequest {
  query: string;
}

/** 运维日志分析条目 */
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

/** 看板 AI 洞察 */
export interface AiInsightSummary {
  healthScore: number;
  replenishCount: number;
  slowMovingCount: number;
  suggestion: string;
  analysisPath?: string;
}

/** 销售预测点 */
export interface AiSalesForecastPoint {
  date: string;
  amount: number;
}
