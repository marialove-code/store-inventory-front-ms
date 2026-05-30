import { normalizeProduct } from '@/views/goods/product/utils';

export interface GoodsOption {
  label: string;
  value: string;
  goodsName: string;
}

/** 商品列表 → 入库/出库下拉选项 */
export function mapProductsToGoodsOptions(records: Record<string, unknown>[]): GoodsOption[] {
  return records.map((row) => {
    const p = normalizeProduct(row);
    return { label: p.productName, value: p.id, goodsName: p.productName };
  });
}

/** 快捷补货等场景：预填商品不在下拉列表时补一条选项，避免 Select 只显示 ID */
export function mergePrefillGoodsOption(
  options: GoodsOption[],
  prefill?: { goodsId: string; goodsName: string }
): GoodsOption[] {
  if (!prefill?.goodsId) return options;
  const value = String(prefill.goodsId);
  if (options.some((o) => o.value === value)) return options;
  const name = prefill.goodsName?.trim() || value;
  return [{ label: name, value, goodsName: name }, ...options];
}
