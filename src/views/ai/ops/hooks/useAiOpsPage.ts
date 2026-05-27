import { useMemo, useState } from 'react';
import { mockOpsLogs } from '@/mock/ai';
import type { AiOpsLogItem } from '@/mock/ai';

export function useAiOpsPage() {
  const logs = useMemo(() => mockOpsLogs, []);
  const [selectedId, setSelectedId] = useState<string>(logs[0]?.id ?? '');

  const selected: AiOpsLogItem | undefined = logs.find((l) => l.id === selectedId) ?? logs[0];

  return { logs, selectedId, setSelectedId, selected };
}
