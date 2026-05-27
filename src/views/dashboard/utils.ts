/** 金额千分位 */
export function formatAmount(value: number) {
  return value.toLocaleString('zh-CN', { maximumFractionDigits: 0 });
}

/** 环比/同比文案着色：含 + 为涨，含 - 为跌 */
export function compareTextClass(text: string) {
  if (text.includes('+')) return 'up';
  if (text.includes('-')) return 'down';
  return 'flat';
}
