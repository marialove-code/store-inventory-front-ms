import type { AiProductParseResult } from './types';

const PRODUCT_KEYWORDS: { word: string; keyword: string }[] = [
  { word: '鼠标', keyword: '鼠标' },
  { word: '键盘', keyword: '键盘' },
  { word: '机油', keyword: '机油' },
  { word: '滤芯', keyword: '滤芯' },
  { word: '轮胎', keyword: '轮胎' },
  { word: '液压', keyword: '液压' },
  { word: '大灯', keyword: '大灯' },
];

/** 解析商品自然语言查询（纯前端 mock） */
export function parseAiProductQuery(query: string): AiProductParseResult {
  const q = query.trim();
  const parts: string[] = [];
  const filters: AiProductParseResult['filters'] = {};

  if (q.includes('下架')) {
    filters.shelfStatus = 0;
    parts.push('上架状态 = 已下架');
  } else if (q.includes('上架') && !q.includes('下架')) {
    filters.shelfStatus = 1;
    parts.push('上架状态 = 已上架');
  }

  for (const item of PRODUCT_KEYWORDS) {
    if (q.includes(item.word)) {
      filters.keyword = item.keyword;
      parts.push(`关键词 = ${item.keyword}`);
      break;
    }
  }

  let stockHint: string | undefined;
  const stockMatch = q.match(/库存(?:低于|小于|不足)\s*(\d+)/);
  if (stockMatch) {
    stockHint = `库存 < ${stockMatch[1]}（演示：接口筛选后可在列表中核对库存列）`;
    parts.push(stockHint);
  }

  if (q.includes('销量') && (q.includes('高') || q.includes('最近'))) {
    filters.sortField = 'actualSalePrice';
    filters.sortOrder = 'desc';
    parts.push('排序 = 按销量相关字段降序（演示）');
  }

  if (parts.length === 0) {
    filters.keyword = q.slice(0, 32);
    parts.push(`关键词 = ${filters.keyword}`);
  }

  const insight =
    parts.length > 0
      ? `AI 已理解您的需求：${parts.join('；')}。正在应用筛选条件…`
      : 'AI 正在分析您的搜索意图…';

  return { insight, filters, stockHint };
}

/** 匹配客服 FAQ */
export function matchChatFaqKey(text: string): string {
  const t = text.trim();
  if (t.includes('订单')) return 'order';
  if (t.includes('商品') || t.includes('新增')) return 'product';
  if (t.includes('库存')) return 'stock';
  if (t.includes('权限') || t.includes('角色')) return 'permission';
  return 'default';
}
