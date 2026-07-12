import { useCallback, useState } from 'react';
import { aiApi, notifyApiError } from '@/api';
import type { AiSqlParseResult } from '@/api/types/ai';

export function useAiSqlPage() {
  const [query, setQuery] = useState('');
  const [thinking, setThinking] = useState(false);
  const [result, setResult] = useState<AiSqlParseResult | null>(null);

  const runQuery = useCallback(async (text: string) => {
    const q = text.trim();
    if (!q) return;
    setThinking(true);
    setResult(null);
    try {
      const res = await aiApi.sqlQuery({ query: q });
      setResult(res.data);
    } catch (err: unknown) {
      notifyApiError(err, 'SQL 查询失败');
    } finally {
      setThinking(false);
    }
  }, []);

  return { query, setQuery, thinking, result, runQuery };
}
