import { useCallback, useEffect, useState } from 'react';
import { aiApi, notifyApiError } from '@/api';
import type { AiReplenishItem } from '@/api/types/ai';

/** 库存预警页：拉取 AI 补货建议 */
export function useAiReplenish() {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<AiReplenishItem[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await aiApi.replenishAdvice();
      setItems(res.data ?? []);
    } catch (err: unknown) {
      notifyApiError(err, '加载 AI 补货建议失败');
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { loading, items, reload: load };
}
