import { useCallback, useRef, useState } from 'react';
import { aiApi } from '@/api/modules/ai';
import {
  AI_CHAT_CHAR_MS,
  AI_CHAT_QUICK_QUESTIONS,
  AI_CHAT_WELCOME,
  type AiChatMessage,
} from '@/api/types/ai';
import { getApiErrorMessage } from '@/api/request';

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * AI 客服对话 Hook（对接后端 Spring AI + 通义千问）。
 * <p>
 * 流程：用户发消息 → 调 POST /ai/chat → 拿到 reply → 打字机效果展示。
 * sessionId 存在 ref 里，多轮对话时自动带给后端。
 * </p>
 */
export function useAiChat() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: AI_CHAT_WELCOME,
    },
  ]);
  const typingRef = useRef(false);
  /** 后端返回的会话 ID，多轮对话必须原样回传 */
  const sessionIdRef = useRef<string | undefined>(undefined);

  const typeReply = useCallback((fullText: string) => {
    const msgId = uid();
    setMessages((prev) => [...prev, { id: msgId, role: 'assistant', content: '', typing: true }]);

    let index = 0;
    const tick = () => {
      index += 1;
      const slice = fullText.slice(0, index);
      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, content: slice, typing: index < fullText.length } : m))
      );
      if (index < fullText.length) {
        window.setTimeout(tick, AI_CHAT_CHAR_MS);
      } else {
        typingRef.current = false;
      }
    };
    window.setTimeout(tick, AI_CHAT_CHAR_MS);
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || typingRef.current) return;

      setMessages((prev) => [...prev, { id: uid(), role: 'user', content: trimmed }]);
      setInput('');
      typingRef.current = true;

      // 先展示「正在输入」占位气泡
      const pendingId = uid();
      setMessages((prev) => [...prev, { id: pendingId, role: 'assistant', content: '', typing: true }]);

      try {
        const res = await aiApi.chat({
          message: trimmed,
          sessionId: sessionIdRef.current,
        });
        sessionIdRef.current = res.data.sessionId;

        // 移除占位气泡，用打字机展示真实回复
        setMessages((prev) => prev.filter((m) => m.id !== pendingId));
        typeReply(res.data.reply);
      } catch (err) {
        typingRef.current = false;
        const errText = getApiErrorMessage(err, '智能客服暂时不可用，请稍后再试');
        setMessages((prev) =>
          prev.map((m) => (m.id === pendingId ? { ...m, content: errText, typing: false } : m))
        );
      }
    },
    [typeReply]
  );

  const quickQuestions = AI_CHAT_QUICK_QUESTIONS;

  return {
    input,
    setInput,
    messages,
    sendMessage,
    quickQuestions,
  };
}
