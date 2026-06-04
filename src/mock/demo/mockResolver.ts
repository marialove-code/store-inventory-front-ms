import type { InternalAxiosRequestConfig } from 'axios';
import type { Result } from '@/api/types/global';
import { delay } from './utils';

type Params = Record<string, unknown>;

function getParams(config: InternalAxiosRequestConfig): Params {
  return (config.params as Params) || {};
}

function pathOnly(url: string): string {
  const u = url.split('?')[0];
  return u.startsWith('/') ? u : `/${u}`;
}

/** 解析并返回 mock Result；不支持则返回 null 走真实请求 */
export async function resolveMockResponse(
  config: InternalAxiosRequestConfig
): Promise<Result<unknown> | null> {
  const method = (config.method || 'get').toLowerCase();
  const url = pathOnly(config.url || '');
  const params = getParams(config);

  await delay();

  // 商品管理模块走真实后端，不在此 mock（/goods/**）

  // 订单（列表/发货/退款）走真实后端（/order/info/**、/order/delivery/**、/order/refund/**）；商品走真实后端（/goods/**）

  // 库存列表、入库、出库、预警、流水走真实后端（/inventory/stock/**、/inventory/stockin/**、/inventory/stockout/**、/inventory/warn/**、/inventory/flow/**）

  // Redis / 服务 / 接口监控走真实后端（/monitor/redis、/monitor/server、/monitor/api）

  // 门店销售走真实后端（/shop/**）

  // 登录日志 / 操作日志走真实后端（/system/login/log/**、/system/operate/log/**、/system/login/mylog/**）

  // 首页工作台走真实后端（/dashboard/index）

  return null;
}
