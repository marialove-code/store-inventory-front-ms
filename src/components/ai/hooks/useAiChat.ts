import { useCallback, useRef, useState } from 'react';
import {
  AI_CHAT_CHAR_MS,
  AI_CHAT_REPLIES,
  AI_CHAT_QUICK_QUESTIONS,
  matchChatFaqKey,
} from '@/mock/ai';
import type { AiChatMessage } from '@/mock/ai';

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useAiChat() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: AI_CHAT_REPLIES.default,
    },
  ]);
  const typingRef = useRef(false);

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
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || typingRef.current) return;

      setMessages((prev) => [...prev, { id: uid(), role: 'user', content: trimmed }]);
      setInput('');
      typingRef.current = true;

      const key = matchChatFaqKey(trimmed);
      const reply = AI_CHAT_REPLIES[key] ?? AI_CHAT_REPLIES.default;
      window.setTimeout(() => typeReply(reply), 400);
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
