import { http } from '../request';
import type { AiChatRequest, AiChatResponse } from '../types/ai';

/**
 * AI 相关 API
 */
export const aiApi = {
  /**
   * POST /ai/chat
   * 智能客服单轮对话（多轮请携带 sessionId）
   */
  chat: (data: AiChatRequest) => http.post<AiChatResponse>('/ai/chat', data),
};
