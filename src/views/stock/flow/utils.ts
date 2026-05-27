import type { StockFlowItem } from './types';

export function normalizeFlow(row: Record<string, unknown>): StockFlowItem {
  return {
    id: String(row.id ?? ''),
    goodsId: row.goodsId != null ? String(row.goodsId) : undefined,
    goodsName: String(row.goodsName ?? ''),
    beforeStock: Number(row.beforeStock ?? 0),
    changeStock: Number(row.changeStock ?? 0),
    afterStock: Number(row.afterStock ?? 0),
    operateType: String(row.operateType ?? ''),
    operator: row.operator != null ? String(row.operator) : undefined,
    createTime: String(row.createTime ?? ''),
    bizNo: row.bizNo != null ? String(row.bizNo) : undefined,
    remark: row.remark != null ? String(row.remark) : undefined,
  };
}
