/** 统一 API 响应结构 */
export interface Result<T = unknown> {
  code: number;
  message: string;
  data: T;
}

/** 分页列表响应 */
export interface PageResult<T> {
  records: T[];
  total: number;
  current: number;
  size: number;
}

/** @deprecated 请使用 Result */
export type ApiResponse<T = unknown> = Result<T>;

export interface PageParams {
  pageNum?: number;
  pageSize?: number;
  [key: string]: unknown;
}
