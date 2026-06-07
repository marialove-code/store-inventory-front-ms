export const IMG_ACCEPT = '.png,.jpg,.jpeg,.webp';
export const IMG_MAX_SIZE = 5 * 1024 * 1024;
export const IMPORT_ACCEPT = '.xlsx,.xls';

/** 商品导入/导出功能开关，待后端联调完成后改为 true */
export const PRODUCT_IMPORT_EXPORT_ENABLED = false;

/** 商品单位（前端写死，下拉选择 + 模糊搜索） */
export const PRODUCT_UNIT_OPTIONS: { label: string; value: string }[] = [
  { label: '件', value: '件' },
  { label: '个', value: '个' },
  { label: '台', value: '台' },
  { label: '套', value: '套' },
  { label: '箱', value: '箱' },
  { label: '包', value: '包' },
  { label: '盒', value: '盒' },
  { label: '袋', value: '袋' },
  { label: '瓶', value: '瓶' },
  { label: '桶', value: '桶' },
  { label: '罐', value: '罐' },
  { label: '卷', value: '卷' },
  { label: '张', value: '张' },
  { label: '条', value: '条' },
  { label: '根', value: '根' },
  { label: '片', value: '片' },
  { label: '米', value: '米' },
  { label: 'kg', value: 'kg' },
  { label: 'g', value: 'g' },
  { label: '吨', value: '吨' },
  { label: 'L', value: 'L' },
  { label: 'ml', value: 'ml' },
];
