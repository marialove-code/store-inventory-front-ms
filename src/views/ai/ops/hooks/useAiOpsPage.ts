import { useCallback, useEffect, useState } from 'react';
import { aiApi, notifyApiError } from '@/api';
import type { AiOpsLogItem } from '@/api/types/ai';

export function useAiOpsPage() {
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<AiOpsLogItem[]>([]);
  const [selectedId, setSelectedId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await aiApi.opsAnalyze();
      const list = res.data ?? [];
      setLogs(list);
      setSelectedId((prev) => (list.some((l) => l.id === prev) ? prev : list[0]?.id ?? ''));
    } catch (err: unknown) {
      notifyApiError(err, '加载运维分析失败');
      setLogs([]);
      setSelectedId('');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const selected = logs.find((l) => l.id === selectedId) ?? logs[0];

  return { loading, logs, selectedId, setSelectedId, selected, reload: load };
}
