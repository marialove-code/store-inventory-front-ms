import type { BrandOption, CategoryTreeNode, Product } from './types';
import { normalizeUploadPathForApi } from '@/utils/common';

export const numOrUndef = (v: unknown): number | undefined =>
  v != null && v !== '' && !Number.isNaN(Number(v)) ? Number(v) : undefined;

/** 解析 images 字段（TEXT 存 JSON 数组） */
export const parseImagesField = (raw: unknown): string[] => {
  if (Array.isArray(raw)) {
    return raw.map(String).filter(Boolean);
  }
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
    } catch {
      return [];
    }
  }
  return [];
};

/** 商品全部图片：优先 images，否则退化为 mainImage */
export const getProductImageList = (product: Pick<Product, 'images' | 'mainImage'>): string[] => {
  if (product.images && product.images.length > 0) {
    return product.images;
  }
  return product.mainImage ? [product.mainImage] : [];
};

/** 列表行数据：兼容后端小驼峰 / 下划线混返 */
export const normalizeProduct = (row: Record<string, unknown>): Product => {
  const r = row as Record<string, any>;
  const images = parseImagesField(r.images ?? r.images_json);
  return {
    id: String(r.id ?? ''),
    mainImage: r.mainImage ?? r.main_image,
    images,
    productName: r.productName ?? r.product_name ?? '',
    specModel: r.specModel ?? r.spec_model,
    productCode: r.productCode ?? r.product_code,
    categoryId: String(r.categoryId ?? r.category_id ?? ''),
    categoryName: r.categoryName ?? r.category_name,
    brandId: r.brandId ?? r.brand_id,
    brandName: r.brandName ?? r.brand_name,
    supplierName: r.supplierName ?? r.supplier_name,
    unit: r.unit,
    costPrice: numOrUndef(r.costPrice ?? r.cost_price),
    salePrice: Number(r.salePrice ?? r.sale_price ?? 0),
    stock: r.stock != null ? Number(r.stock) : 0,
    stockWarn: r.stockWarn != null ? Number(r.stockWarn ?? r.stock_warn) : 0,
    showcasePosition: r.showcasePosition ?? r.showcase_position,
    shelfStatus: Number(r.shelfStatus ?? r.shelf_status ?? 0),
    sort: r.sort != null ? Number(r.sort) : 0,
    createTime: r.createTime ?? r.create_time,
    updateTime: r.updateTime ?? r.update_time,
  };
};

/** 从分类树中按 id 查找分类名称 */
export const findCategoryNameInTree = (
  nodes: CategoryTreeNode[],
  categoryId?: string
): string | undefined => {
  if (!categoryId) return undefined;
  for (const node of nodes) {
    if (node.value === categoryId) return node.title;
    if (node.children?.length) {
      const found = findCategoryNameInTree(node.children, categoryId);
      if (found) return found;
    }
  }
  return undefined;
};

/** 从品牌选项中按 id 查找品牌名称 */
export const findBrandName = (options: BrandOption[], brandId?: string): string | undefined => {
  if (!brandId) return undefined;
  return options.find((b) => b.id === brandId)?.brandName;
};

/** 提交体：仅包含表字段（小驼峰），不含 price / isDeleted 等；编辑时不传库存字段 */
export const buildProductPayload = (
  values: Record<string, any>,
  imageUrls: string[],
  isEdit = false
) => ({
  mainImage: imageUrls[0] ? normalizeUploadPathForApi(imageUrls[0]) : undefined,
  /** 后端入库时可序列化为 TEXT；若接口要求字符串可改为 JSON.stringify(imageUrls) */
  images:
    imageUrls.length > 0
      ? imageUrls.map(normalizeUploadPathForApi).filter(Boolean)
      : undefined,
  productName: values.productName,
  specModel: values.specModel,
  productCode: values.productCode,
  categoryId: values.categoryId,
  categoryName: values.categoryName,
  brandId: values.brandId,
  brandName: values.brandName,
  supplierName: values.supplierName,
  unit: values.unit,
  costPrice: values.costPrice,
  salePrice: values.salePrice,
  ...(!isEdit && {
    stock: values.stock ?? 0,
    stockWarn: values.stockWarn ?? 0,
  }),
  showcasePosition: values.showcasePosition,
  shelfStatus: values.shelfStatus ? 1 : 0,
  sort: values.sort ?? 0,
});

export const formatMoney = (v?: number) => (v != null && !Number.isNaN(v) ? `¥${Number(v).toFixed(2)}` : '-');

/** 毛利率 = (售价 - 进货价) / 售价（按 salePrice） */
export const calcGrossMargin = (cost?: number, sale?: number): string => {
  const s = sale ?? 0;
  const c = cost ?? 0;
  if (s <= 0) return '-';
  return `${(((s - c) / s) * 100).toFixed(2)}%`;
};
