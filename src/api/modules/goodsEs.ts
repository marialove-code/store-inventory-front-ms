import { http } from '../request';

/** ES 关键词命中（与 platform GoodsEsHitVO 对齐） */
export interface GoodsEsHit {
  goodsId: string;
  productName?: string;
  specModel?: string;
  categoryName?: string;
  brandName?: string;
  shelfStatus?: number;
  score?: number;
}

/**
 * 商品 Elasticsearch 检索（platform-service）
 */
export const goodsEsApi = {
  /**
   * GET /es/goods/search
   * 关键词 multiMatch（商品名 + 规格）
   */
  search: (q: string) =>
    http.get<GoodsEsHit[]>('/es/goods/search', {
      params: { q },
    }),

  /**
   * POST /dev/es/goods/reindex
   * 学习用：从 PG 全量写入 ES（走 /dev 路径，与白名单及既有演示一致）
   */
  reindex: () =>
    http.post<{ index?: string; count: number; message?: string }>(
      '/dev/es/goods/reindex',
      {}
    ),
};
