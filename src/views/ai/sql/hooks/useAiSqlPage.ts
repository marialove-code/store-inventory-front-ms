import { useCallback, useState } from 'react';
import { AI_THINKING_MS, getMockSqlResult } from '@/mock/ai';
import type { AiSqlParseResult } from '@/mock/ai';

export function useAiSqlPage() {
  const [query, setQuery] = useState('');
  const [thinking, setThinking] = useState(false);
  const [result, setResult] = useState<AiSqlParseResult | null>(null);

  const runQuery = useCallback((text: string) => {
    const q = text.trim();
    if (!q) return;
    setThinking(true);
    setResult(null);
    window.setTimeout(() => {
      setResult(getMockSqlResult(q));
      setThinking(false);
    }, AI_THINKING_MS);
  }, []);

  return { query, setQuery, thinking, result, runQuery };
}
