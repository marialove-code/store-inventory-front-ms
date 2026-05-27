/** 表格序号列计算 */
export function tableRowIndex(page: number, pageSize: number, index: number) {
  return (page - 1) * pageSize + index + 1;
}
