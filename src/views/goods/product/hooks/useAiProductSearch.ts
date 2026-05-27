import { useCallback, useEffect, useState } from 'react';
import {
  AI_PRODUCT_SEARCH_PLACEHOLDERS,
  AI_THINKING_MS,
  parseAiProductQuery,
} from '@/mock/ai';
import type { ProductSearchParams } from '../types';

interface UseAiProductSearchOptions {
  setSearchParams: React.Dispatch<React.SetStateAction<ProductSearchParams>>;
  onSearch: () => void;
  setSorter: React.Dispatch<
    React.SetStateAction<{ field?: string; order?: 'ascend' | 'descend' }>
  >;
}

export function useAiProductSearch({
  setSearchParams,
  onSearch,
  setSorter,
}: UseAiProductSearchOptions) {
  const [query, setQuery] = useState('');
  const [thinking, setThinking] = useState(false);
  const [insight, setInsight] = useState('');
  const [hideClassicKeyword, setHideClassicKeyword] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % AI_PRODUCT_SEARCH_PLACEHOLDERS.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, []);

  const runAiSearch = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;

      setThinking(true);
      setInsight('');
      setHideClassicKeyword(true);

      window.setTimeout(() => {
        const parsed = parseAiProductQuery(text);
        setInsight(parsed.insight);
        setSearchParams((prev) => ({
          ...prev,
          keyword: parsed.filters.keyword ?? prev.keyword,
          shelfStatus: parsed.filters.shelfStatus ?? prev.shelfStatus,
        }));
        if (parsed.filters.sortField && parsed.filters.sortOrder) {
          setSorter({
            field: parsed.filters.sortField,
            order: parsed.filters.sortOrder === 'desc' ? 'descend' : 'ascend',
          });
        }
        setThinking(false);
        onSearch();
      }, AI_THINKING_MS);
    },
    [onSearch, setSearchParams, setSorter]
  );

  const placeholder = AI_PRODUCT_SEARCH_PLACEHOLDERS[placeholderIndex];

  return {
    query,
    setQuery,
    thinking,
    insight,
    hideClassicKeyword,
    placeholder,
    runAiSearch,
  };
}
