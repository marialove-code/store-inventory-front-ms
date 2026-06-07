import type {
  AiInventoryHealthData,
  AiOpsLogItem,
  AiReplenishItem,
  AiSalesForecastPoint,
  AiSqlParseResult,
} from './types';

export const mockInventoryHealth: AiInventoryHealthData = {
  score: 78,
  scoreLabel: '良好',
  highRiskProducts: [
    { name: '机油滤芯 LF-01', stock: 12, warn: 30, risk: 'high' },
    { name: '实心胎 650-10', stock: 18, warn: 25, risk: 'high' },
    { name: '液压油缸修理包', stock: 22, warn: 35, risk: 'medium' },
  ],
  turnover: [
    { label: '整体周转天数', value: '32 天', trend: 'down' },
    { label: '滞销 SKU 占比', value: '8.6%', trend: 'flat' },
    { label: '近30天动销率', value: '76.2%', trend: 'up' },
  ],
  suggestions: [
    '优先补货机油滤芯 LF-01、实心胎 650-10，预计 3 天内断货风险较高。',
    '轮胎轮毂类周转偏慢，建议结合促销清理长尾 SKU。',
    '电气件库存结构合理，可维持当前安全库存策略。',
  ],
};

export const mockSalesForecast7d: AiSalesForecastPoint[] = [
  { date: '预测一', amount: 44800 },
  { date: '预测二', amount: 46200 },
  { date: '预测三', amount: 43500 },
  { date: '预测四', amount: 48100 },
  { date: '预测五', amount: 50200 },
  { date: '预测六', amount: 47800 },
  { date: '预测七', amount: 51600 },
];

export const mockReplenishAdvice: AiReplenishItem[] = [
  {
    id: '1',
    productName: '机油滤芯 LF-01',
    currentStock: 12,
    suggestQty: 80,
    riskLevel: 'high',
    reason: '库存低于安全线，近7天销量 148 件，预计 3 天断货',
  },
  {
    id: '2',
    productName: '实心胎 650-10',
    currentStock: 18,
    suggestQty: 60,
    riskLevel: 'high',
    reason: '周转快且补货周期长，建议一次性补足',
  },
  {
    id: '3',
    productName: '多路阀片组件',
    currentStock: 26,
    suggestQty: 40,
    riskLevel: 'medium',
    reason: '库存接近预警阈值，销量呈上升趋势',
  },
  {
    id: '4',
    productName: 'LED 大灯总成',
    currentStock: 35,
    suggestQty: 25,
    riskLevel: 'low',
    reason: '季节性需求平稳，建议小批量补货',
  },
];

export const mockOpsLogs: AiOpsLogItem[] = [
  {
    id: '1',
    level: 'error',
    service: 'Redis',
    message: 'Redis 连接超时：Connection timed out after 3000ms',
    time: '2026-05-25 10:23:18',
    analysis:
      '连接池耗尽或 Redis 实例负载过高，常见于峰值流量或慢查询堆积。当前节点 192.168.1.12:6379 响应延迟 P99 > 2s。',
    solution: '检查 maxclients 与连接池配置；扩容 Redis 只读副本；排查大 Key 与阻塞命令。',
    risk: 'high',
  },
  {
    id: '2',
    level: 'warn',
    service: 'Order-Service',
    message: '订单服务接口 /api/order/info/list 响应时间 > 2000ms',
    time: '2026-05-25 09:58:42',
    analysis: '数据库慢查询导致，order 表缺少组合索引，分页查询扫描行数过多。',
    solution: '为 create_time + status 添加联合索引；开启慢 SQL 日志并优化分页。',
    risk: 'medium',
  },
  {
    id: '3',
    level: 'info',
    service: 'Gateway',
    message: '网关限流触发：租户 tenant_001 QPS 超限',
    time: '2026-05-25 09:12:05',
    analysis: '促销活动期间流量突增，触发默认限流策略，属预期保护行为。',
    solution: '临时调高租户配额或启用弹性扩容；确认 CDN 缓存命中率。',
    risk: 'low',
  },
];

const SQL_TOP_SALES: AiSqlParseResult = {
  sql: `SELECT g.product_name, SUM(oi.quantity) AS total_qty, SUM(oi.amount) AS total_amount
FROM order_item oi
JOIN goods_product g ON g.id = oi.product_id
WHERE oi.create_time >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY g.id, g.product_name
ORDER BY total_qty DESC
LIMIT 10;`,
  columns: [
    { title: '商品名称', dataIndex: 'productName', key: 'productName' },
    { title: '销量', dataIndex: 'qty', key: 'qty' },
    { title: '销售额', dataIndex: 'amount', key: 'amount' },
  ],
  rows: [
    { productName: '全合成机油 5W-30', qty: 186, amount: 55800 },
    { productName: '实心胎 650-10', qty: 162, amount: 97200 },
    { productName: '机油滤芯 LF-01', qty: 148, amount: 11840 },
  ],
};

const SQL_CATEGORY_STOCK: AiSqlParseResult = {
  sql: `SELECT c.category_name, SUM(s.quantity) AS stock_qty
FROM stock s
JOIN goods_category c ON c.id = s.category_id
GROUP BY c.id, c.category_name
ORDER BY stock_qty DESC;`,
  columns: [
    { title: '分类', dataIndex: 'category', key: 'category' },
    { title: '库存总量', dataIndex: 'qty', key: 'qty' },
  ],
  rows: [
    { category: '机油滤芯', qty: 12840 },
    { category: '轮胎轮毂', qty: 9620 },
    { category: '液压件', qty: 7850 },
  ],
};

const SQL_ORDER_TODAY: AiSqlParseResult = {
  sql: `SELECT DATE(create_time) AS order_date, COUNT(*) AS order_count, SUM(pay_amount) AS total_amount
FROM \`order\`
WHERE DATE(create_time) = CURDATE()
GROUP BY DATE(create_time);`,
  columns: [
    { title: '日期', dataIndex: 'date', key: 'date' },
    { title: '订单数', dataIndex: 'count', key: 'count' },
    { title: '金额', dataIndex: 'amount', key: 'amount' },
  ],
  rows: [{ date: '2026-05-25', count: 142, amount: 286580 }],
};

/** 根据自然语言返回 mock SQL 结果 */
export function getMockSqlResult(query: string): AiSqlParseResult {
  const q = query.trim().toLowerCase();
  if (q.includes('分类') && q.includes('库存')) return SQL_CATEGORY_STOCK;
  if (q.includes('今日') && (q.includes('订单') || q.includes('金额'))) return SQL_ORDER_TODAY;
  return SQL_TOP_SALES;
}

/** 客服 mock 回复 */
export const AI_CHAT_REPLIES: Record<string, string> = {
  order:
    '创建订单：进入「订单管理」→「订单列表」，点击「新建订单」，选择客户与商品明细后提交。支持草稿保存与批量导入（演示环境为模拟流程）。',
  product:
    '新增商品：进入「商品管理」→「商品列表」，点击「新增」填写基础信息、价格与库存预警值，上传主图后保存。上架前请确认分类与品牌已维护。',
  stock:
    '查看库存：进入「库存管理」→「库存列表」可按 SKU/仓库筛选；「库存预警」查看低于安全库存的商品；「库存流水」追溯出入库记录。',
  permission:
    '分配权限：进入「系统管理」→「角色管理」，编辑角色勾选菜单与按钮权限；在「用户管理」为用户绑定角色即可生效。超级管理员拥有全部权限。',
  default:
    '您好，我是智联小助手（演示版）～ 专注 Zhilink Lab 进销存与订单管理场景，可解答订单、商品、库存与权限等问题。点击上方快捷问题，或直接输入您想了解的内容。',
};
