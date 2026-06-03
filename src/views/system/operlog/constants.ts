export const OPER_LOG_STATUS_OPTIONS = [
  { label: '成功', value: 'SUCCESS' as const },
  { label: '失败', value: 'FAIL' as const },
];

/** 敏感操作类型（表格行标红） */
export const SENSITIVE_OPERATION_TYPES = ['DELETE', 'UPDATE', '删除', '修改'];
