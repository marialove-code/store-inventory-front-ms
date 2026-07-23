import { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import { aiApi, goodsEsApi, goodsProductApi } from '@/api';
import {
  AI_PRODUCT_ES_PLACEHOLDERS,
  AI_PRODUCT_SEARCH_PLACEHOLDERS,
  AI_PRODUCT_SEMANTIC_PLACEHOLDERS,
} from '@/api/types/ai';
import { getApiErrorMessage } from '@/api/request';
import type { Product, ProductSearchParams } from '../types';
import { normalizeProduct } from '../utils';

/** 条件智搜 | 语义 RAG | ES 关键词 */
export type AiSearchMode = 'parse' | 'semantic' | 'es';

interface UseAiProductSearchOptions {
  setSearchParams: React.Dispatch<React.SetStateAction<ProductSearchParams>>;
  onSearch: () => void;
  setSorter: React.Dispatch<
    React.SetStateAction<{ field?: string; order?: 'ascend' | 'descend' }>
  >;
  /** 命中 id 回填表格（语义 / ES 共用） */
  applySemanticProducts: (products: Product[], insight: string) => void;
  /** 切回条件搜 / 清空覆盖结果时恢复分页列表 */
  clearSemanticOverride: () => void;
}

function placeholdersFor(mode: AiSearchMode): string[] {
  if (mode === 'semantic') return AI_PRODUCT_SEMANTIC_PLACEHOLDERS;
  if (mode === 'es') return AI_PRODUCT_ES_PLACEHOLDERS;
  return AI_PRODUCT_SEARCH_PLACEHOLDERS;
}

export function useAiProductSearch({
  setSearchParams,
  onSearch,
  setSorter,
  applySemanticProducts,
  clearSemanticOverride,
}: UseAiProductSearchOptions) {
  const [mode, setMode] = useState<AiSearchMode>('parse');
  const [query, setQuery] = useState('');
  const [thinking, setThinking] = useState(false);
  const [insight, setInsight] = useState('');
  const [hideClassicKeyword, setHideClassicKeyword] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [reindexLoading, setReindexLoading] = useState(false);

  const placeholders = placeholdersFor(mode);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % placeholders.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [placeholders.length]);

  const switchMode = useCallback(
    (next: AiSearchMode) => {
      setMode(next);
      setInsight('');
      setPlaceholderIndex(0);
      clearSemanticOverride();
      setHideClassicKeyword(next !== 'parse');
    },
    [clearSemanticOverride]
  );

  /** 条件智搜 V1：parse → 写筛选 → 刷分页列表 */
  const runParseSearch = useCallback(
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
      clearSemanticOverride();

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
    [clearSemanticOverride, onSearch, setSearchParams, setSorter]
  );

  /** 语义智搜 V2：TopK + RAG → listByIds → 填表 */
  const runSemanticSearch = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text) {
        message.warning('请先输入想找的商品描述，或点击下方示例');
        return;
      }

      setQuery(text);
      setThinking(true);
      setInsight('');
      setHideClassicKeyword(true);

      try {
        const hitRes = await aiApi.semanticSearch(text, 10);
        const payload = hitRes.data;
        const hits = payload?.hits || [];
        const ragSummary = payload?.ragSummary?.trim() || '';

        if (hits.length === 0) {
          const emptyInsight =
            ragSummary || `未找到与「${text}」语义相近的商品，可换个说法或先重建向量索引`;
          applySemanticProducts([], emptyInsight);
          setInsight(emptyInsight);
          return;
        }

        const ids = hits.map((h) => h.goodsId).filter(Boolean);
        const listRes = await goodsProductApi.listByIds(ids);
        const rows = (listRes.data || []) as Record<string, unknown>[];
        const products = rows.map((row) => normalizeProduct(row));

        const insightText = ragSummary || `语义命中 ${products.length} 件（按相关度排序）`;
        applySemanticProducts(products, insightText);
        setInsight(insightText);
      } catch (err) {
        setInsight(getApiErrorMessage(err, '语义搜索暂时不可用'));
        message.error(getApiErrorMessage(err, '语义搜索失败'));
      } finally {
        setThinking(false);
      }
    },
    [applySemanticProducts]
  );

  /** ES 关键词：multiMatch → listByIds → 填表 */
  const runEsSearch = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text) {
        message.warning('请先输入关键词，或点击下方示例');
        return;
      }

      setQuery(text);
      setThinking(true);
      setInsight('');
      setHideClassicKeyword(true);

      try {
        const hitRes = await goodsEsApi.search(text);
        const hits = hitRes.data || [];

        if (hits.length === 0) {
          const emptyInsight = `ES 未命中「${text}」，可换词或先重建 ES 索引（需本机 Docker ES 已启动）`;
          applySemanticProducts([], emptyInsight);
          setInsight(emptyInsight);
          return;
        }

        const ids = hits.map((h) => h.goodsId).filter(Boolean);
        const listRes = await goodsProductApi.listByIds(ids);
        const rows = (listRes.data || []) as Record<string, unknown>[];
        const products = rows.map((row) => normalizeProduct(row));

        const topNames = hits
          .slice(0, 3)
          .map((h) => h.productName || h.goodsId)
          .join('、');
        const insightText = `ES 关键词命中 ${products.length} 件（按相关度排序），例如：${topNames}。库存与价格以表格（PG）为准。`;
        applySemanticProducts(products, insightText);
        setInsight(insightText);
      } catch (err) {
        setInsight(getApiErrorMessage(err, 'ES 搜索暂时不可用，请确认本机 9200 已启动'));
        message.error(getApiErrorMessage(err, 'ES 搜索失败'));
      } finally {
        setThinking(false);
      }
    },
    [applySemanticProducts]
  );

  const runAiSearch = useCallback(
    async (raw: string) => {
      if (mode === 'semantic') {
        await runSemanticSearch(raw);
      } else if (mode === 'es') {
        await runEsSearch(raw);
      } else {
        await runParseSearch(raw);
      }
    },
    [mode, runParseSearch, runSemanticSearch, runEsSearch]
  );

  const reindexEmbedding = useCallback(async () => {
    setReindexLoading(true);
    try {
      const res = await aiApi.reindexEmbedding();
      const count = res.data?.count ?? 0;
      message.success(res.data?.message || `向量索引已重建，写入 ${count} 条`);
    } catch (err) {
      message.error(getApiErrorMessage(err, '重建向量索引失败'));
    } finally {
      setReindexLoading(false);
    }
  }, []);

  const reindexEs = useCallback(async () => {
    setReindexLoading(true);
    try {
      const res = await goodsEsApi.reindex();
      const count = res.data?.count ?? 0;
      message.success(res.data?.message || `ES 索引已重建，写入 ${count} 条`);
    } catch (err) {
      message.error(getApiErrorMessage(err, '重建 ES 索引失败，请确认本机 9200 已启动'));
    } finally {
      setReindexLoading(false);
    }
  }, []);

  const placeholder = placeholders[placeholderIndex % placeholders.length];

  return {
    mode,
    switchMode,
    query,
    setQuery,
    thinking,
    insight,
    hideClassicKeyword,
    placeholder,
    runAiSearch,
    reindexEmbedding,
    reindexEs,
    reindexLoading,
  };
}
