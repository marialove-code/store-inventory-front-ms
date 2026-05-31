/** 金额千分位 */
export function formatAmount(value: number) {
  return value.toLocaleString('zh-CN', { maximumFractionDigits: 0 });
}

/** 人民币金额（带 ¥ 前缀） */
export function formatCurrency(value: number) {
  return `¥${formatAmount(value)}`;
}

/** 环比文案着色：↑ 涨 / ↓ 跌（兼容 +/-） */
export function compareTextClass(text: string, danger = false) {
  const isUp = text.includes('↑') || text.includes('+');
  const isDown = text.includes('↓') || text.includes('-');
  if (danger) {
    if (isUp) return 'dangerUp';
    if (isDown) return 'dangerDown';
    return 'flat';
  }
  if (isUp) return 'up';
  if (isDown) return 'down';
  return 'flat';
}
