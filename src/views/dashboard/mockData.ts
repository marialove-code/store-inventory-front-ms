import type {
  CategoryStockItem,
  DashboardStatItem,
  HotProductItem,
  SalesTrendPoint,
  TodoItem,
} from './types';

export const mockStatCards: DashboardStatItem[] = [
  {
    key: 'orderAmount',
    title: '今日订单总额',
    value: 286580,
    suffix: '元',
    ringCompare: '较昨日环比 +12.6%',
    yearCompare: '较去年同期 +18.3%',
  },
  {
    key: 'stockTotal',
    title: '总库存件数',
    value: 42860,
    suffix: '件',
    ringCompare: '较上月环比 +3.2%',
    extraNote: '含在途商品 1,240 件',
  },
  {
    key: 'warnCount',
    title: '库存预警商品数',
    value: 37,
    suffix: '种',
    ringCompare: '较上周环比 -5.1%',
    extraNote: '建议补货，优先处理紧缺商品',
  },
  {
    key: 'orderCount',
    title: '今日订单量',
    value: 142,
    suffix: '单',
    ringCompare: '较昨日环比 +8.4%',
    extraNote: '待发货订单 23 单',
  },
];

export const mockSalesTrend7d: SalesTrendPoint[] = [
  { date: '周一', amount: 32800 },
  { date: '周二', amount: 35200 },
  { date: '周三', amount: 30100 },
  { date: '周四', amount: 38900 },
  { date: '周五', amount: 41600 },
  { date: '周六', amount: 37800 },
  { date: '周日', amount: 43200 },
];

export const mockCategoryStock: CategoryStockItem[] = [
  { categoryName: '机油滤芯', value: 28 },
  { categoryName: '轮胎轮毂', value: 22 },
  { categoryName: '液压件', value: 18 },
  { categoryName: '电气件', value: 15 },
  { categoryName: '属具叉臂', value: 10 },
  { categoryName: '其他', value: 7 },
];

export const mockHotProductsTop10: HotProductItem[] = [
  { goodsName: '全合成机油 5W-30', salesQty: 186 },
  { goodsName: '实心胎 650-10', salesQty: 162 },
  { goodsName: '机油滤芯 LF-01', salesQty: 148 },
  { goodsName: '多路阀片组件', salesQty: 132 },
  { goodsName: '刹车蹄片套装', salesQty: 118 },
  { goodsName: '空气滤芯 AF-88', salesQty: 105 },
  { goodsName: '液压油缸修理包', salesQty: 96 },
  { goodsName: 'LED 大灯总成', salesQty: 88 },
  { goodsName: '座椅总成', salesQty: 76 },
  { goodsName: '配重块 500kg', salesQty: 64 },
];

export const mockTodoList: TodoItem[] = [
  { id: '1', title: '采购单 PO-20260525-001 待确认入库', docType: 'purchase', time: '今天 09:20' },
  { id: '2', title: '出库单 SO-20260525-118 待拣货发运', docType: 'outbound', time: '今天 10:05' },
  { id: '3', title: '退货单 RT-20260524-07 待质检确认', docType: 'return', time: '昨天 16:40' },
  { id: '4', title: '库存盘点任务 PT-库区A 待复核', docType: 'inventory', time: '昨天 11:12' },
  { id: '5', title: '退款申请 RF-20260524-03 待审核', docType: 'audit', time: '昨天 14:30' },
  { id: '6', title: '调价申请 PA-20260523-02 待审核', docType: 'audit', time: '前天 09:00' },
];
