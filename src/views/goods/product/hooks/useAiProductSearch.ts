import { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import { aiApi } from '@/api/modules/ai';
import { AI_PRODUCT_SEARCH_PLACEHOLDERS } from '@/api/types/ai';
import { getApiErrorMessage } from '@/api/request';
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
    async (raw: string) => {
      const text = raw.trim();
      if (!text) {
        message.warning('请先在输入框输入搜索内容，或点击下方蓝色示例');
        return;
      }

      setQuery(text);
      setThinking(true);
      setInsight('');
      setHideClassicKeyword(true);

      try {
        const res = await aiApi.parseProductSearch({ query: text });
        const parsed = res.data;
        setInsight(parsed.stockHint ? `${parsed.insight}（${parsed.stockHint}）` : parsed.insight);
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
        onSearch();
      } catch (err) {
        setInsight(getApiErrorMessage(err, '智能搜索暂时不可用，请使用普通筛选'));
        setHideClassicKeyword(false);
      } finally {
        setThinking(false);
      }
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
