import { http } from '../request';
import type {
  AiChatRequest,
  AiChatResponse,
  AiGoodsSemanticSearchResult,
  AiInsightSummary,
  AiOpsLogItem,
  AiProductParseResult,
  AiProductSearchRequest,
  AiReplenishItem,
  AiSalesForecastPoint,
  AiSqlParseResult,
  AiSqlQueryRequest,
} from '../types/ai';

/** LLM 接口通常比普通 CRUD 慢，覆盖 axios 默认 10s，避免客户端先断开 */
const AI_TIMEOUT_MS = 120000;

/**
 * AI 相关 API
 */
export const aiApi = {
  /**
   * POST /ai/chat
   * 智能客服单轮对话（多轮请携带 sessionId）
   */
  chat: (data: AiChatRequest) =>
    http.post<AiChatResponse>('/ai/chat', data, { timeout: AI_TIMEOUT_MS }),

  /**
   * POST /ai/product/parse
   * 商品智搜 V1：自然语言 → 结构化筛选条件
   */
  parseProductSearch: (data: AiProductSearchRequest) =>
    http.post<AiProductParseResult>('/ai/product/parse', data, { timeout: AI_TIMEOUT_MS }),

  /**
   * GET /ai/goods/semantic-search
   * 商品智搜 V2：语义 TopK + RAG 推荐说明（默认 withRag=true）
   */
  semanticSearch: (q: string, topK = 10) =>
    http.get<AiGoodsSemanticSearchResult>('/ai/goods/semantic-search', {
      params: { q, topK, withRag: true },
      timeout: AI_TIMEOUT_MS,
    }),

  /**
   * POST /ai/goods/reindex-embedding
   * 从商品表重建向量索引（学习/运维用）
   */
  reindexEmbedding: () =>
    http.post<{ count: number; message?: string }>('/ai/goods/reindex-embedding', null, {
      timeout: AI_TIMEOUT_MS,
    }),

  /** GET /ai/inventory/replenish — 低库存 AI 补货建议 */
  replenishAdvice: () =>
    http.get<AiReplenishItem[]>('/ai/inventory/replenish', { timeout: AI_TIMEOUT_MS }),

  /** POST /ai/sql/query — 自然语言 SQL 查询 */
  sqlQuery: (data: AiSqlQueryRequest) =>
    http.post<AiSqlParseResult>('/ai/sql/query', data, { timeout: AI_TIMEOUT_MS }),

  /** GET /ai/ops/analyze — 运维日志 AI 分析 */
  opsAnalyze: () => http.get<AiOpsLogItem[]>('/ai/ops/analyze', { timeout: AI_TIMEOUT_MS }),

  /** GET /ai/dashboard/insight — 看板运营洞察 */
  dashboardInsight: (period = '7d') =>
    http.get<AiInsightSummary>('/ai/dashboard/insight', {
      params: { period },
      timeout: AI_TIMEOUT_MS,
    }),

  /** GET /ai/dashboard/sales-forecast — 7 日销售预测 */
  salesForecast: (period = '7d') =>
    http.get<AiSalesForecastPoint[]>('/ai/dashboard/sales-forecast', {
      params: { period },
      timeout: AI_TIMEOUT_MS,
    }),
};
