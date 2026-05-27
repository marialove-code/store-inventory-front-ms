import type { OperateModuleValue, OperateTypeValue } from './types';

export const OPER_LOG_MODULE_OPTIONS: { label: string; value: OperateModuleValue }[] = [
  { label: '商品', value: '商品管理' },
  { label: '库存', value: '库存管理' },
  { label: '订单', value: '订单管理' },
  { label: '系统', value: '系统管理' },
];

export const OPER_LOG_TYPE_OPTIONS: { label: string; value: OperateTypeValue }[] = [
  { label: '新增', value: '新增' },
  { label: '修改', value: '修改' },
  { label: '删除', value: '删除' },
  { label: '查询', value: '查询' },
  { label: '导出', value: '导出' },
];

export const OPER_LOG_STATUS_OPTIONS = [
  { label: '成功', value: 'SUCCESS' as const },
  { label: '失败', value: 'FAIL' as const },
];

/** 敏感操作类型（表格行标红） */
export const SENSITIVE_OPERATE_TYPES: OperateTypeValue[] = ['修改', '删除'];
