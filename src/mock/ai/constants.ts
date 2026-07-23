/** AI 商品搜索占位提示（轮播）——条件智搜 */
export const AI_PRODUCT_SEARCH_PLACEHOLDERS = [
  '试试：查询库存低于50的鼠标',
  '试试：查询最近销量高的键盘',
  '试试：查找已下架商品',
  '试试：搜索机油滤芯相关商品',
];

/** 语义智搜示例 */
export const AI_PRODUCT_SEMANTIC_EXAMPLES = [
  '续航久一点的手表',
  '适合出差带的充电宝',
  '降噪耳机',
];

/** ES 关键词搜索示例 */
export const AI_PRODUCT_ES_EXAMPLES = ['小米', '手表', '蓝牙耳机'];

/** AI 商品搜索示例（条件智搜） */
export const AI_PRODUCT_SEARCH_EXAMPLES = [
  '查询库存低于50的鼠标',
  '查询最近销量高的键盘',
  '查找已下架商品',
];

/** AI 思考动画时长（毫秒） */
export const AI_THINKING_MS = 1400;

/** SQL 助手示例 */
export const AI_SQL_EXAMPLES = [
  '查询最近7天销量最高商品',
  '统计各分类库存总量',
  '查询今日订单金额汇总',
];

/** 客服快捷问题 */
export const AI_CHAT_QUICK_QUESTIONS: { key: string; label: string; query: string }[] = [
  { key: 'order', label: '如何创建订单', query: '如何创建订单？' },
  { key: 'product', label: '如何新增商品', query: '如何新增商品？' },
  { key: 'stock', label: '如何查看库存', query: '如何查看库存？' },
  { key: 'permission', label: '如何分配权限', query: '如何分配权限？' },
];

/** 客服打字速度（毫秒/字） */
export const AI_CHAT_CHAR_MS = 28;
