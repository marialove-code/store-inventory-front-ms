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
