import type { InternalAxiosRequestConfig } from 'axios';
import type { Result } from '@/api/types/global';
import { ORDER_STATUS } from '@/views/order/shared/constants';
import { REFUND_STATUS } from '@/views/order/shared/constants';
import { demoApiMonitor, demoRedisMonitor, demoServerMonitor, filterApiMonitor } from './data/monitor';
import { demoStore } from './store';
import { delay, includesKw, matchTimeRange, ok, page } from './utils';

type Params = Record<string, unknown>;

function getParams(config: InternalAxiosRequestConfig): Params {
  return (config.params as Params) || {};
}

function getPageParams(p: Params) {
  const pageNum = Number(p.pageNum) || 1;
  const pageSize = Number(p.pageSize) || 10;
  return { pageNum, pageSize };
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
  let body: Record<string, unknown> | undefined;
  const raw = config.data;
  if (typeof raw === 'string' && raw) {
    try {
      body = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      body = undefined;
    }
  } else if (raw && typeof raw === 'object') {
    body = raw as Record<string, unknown>;
  }
  const { pageNum, pageSize } = getPageParams(params);

  await delay();

  // 商品管理模块走真实后端，不在此 mock（/goods/**）

  // ---------- 系统监控 ----------
  if (method === 'get' && url === '/order/list') {
    let list = [...demoStore.orders];
    if (params.orderNo) {
      list = list.filter((o) => includesKw(o.orderNo, String(params.orderNo)));
    }
    if (params.goodsName) {
      list = list.filter((o) => includesKw(o.goodsName, String(params.goodsName)));
    }
    if (params.orderStatus) {
      list = list.filter((o) => o.orderStatus === params.orderStatus);
    }
    list = list.filter((o) =>
      matchTimeRange(o.createTime, params.startTime as string, params.endTime as string)
    );
    list.sort((a, b) => b.createTime.localeCompare(a.createTime));
    return ok(page(list, pageNum, pageSize));
  }

  const orderDetailMatch = url.match(/^\/order\/([^/]+)$/);
  if (method === 'get' && orderDetailMatch && !url.includes('deliver') && !url.includes('refund')) {
    const id = orderDetailMatch[1];
    const row = demoStore.orders.find((o) => o.id === id);
    return row ? ok({ ...row }) : ok(null, '订单不存在');
  }

  if (method === 'post' && url === '/order') {
    const payload = body || {};
    const id = `o${Date.now()}`;
    const row = {
      id,
      orderNo: demoStore.nextOrderNo(),
      userName: String(payload.userName || ''),
      goodsId: String(payload.goodsId || ''),
      goodsName: String(payload.goodsName || ''),
      buyQty: Number(payload.buyQty) || 1,
      orderAmount: Number(payload.orderAmount) || 0,
      orderStatus: ORDER_STATUS.PENDING_PAY,
      remark: payload.remark ? String(payload.remark) : undefined,
      createTime: new Date().toISOString().slice(0, 19).replace('T', ' '),
    };
    demoStore.orders.unshift(row);
    return ok(null, '订单创建成功');
  }

  const orderPayMatch = url.match(/^\/order\/([^/]+)\/pay$/);
  if (method === 'put' && orderPayMatch) {
    const row = demoStore.orders.find((o) => o.id === orderPayMatch[1]);
    if (row && row.orderStatus === ORDER_STATUS.PENDING_PAY) {
      row.orderStatus = ORDER_STATUS.PAID;
    }
    return ok(null, '支付成功');
  }

  const orderCancelMatch = url.match(/^\/order\/([^/]+)\/cancel$/);
  if (method === 'put' && orderCancelMatch) {
    const row = demoStore.orders.find((o) => o.id === orderCancelMatch[1]);
    if (row) row.orderStatus = ORDER_STATUS.CANCELLED;
    return ok(null, '订单已取消');
  }

  // ---------- 发货 ----------
  if (method === 'get' && url === '/order/deliver/list') {
    let list = demoStore.orders.filter((o) => o.orderStatus === ORDER_STATUS.PAID);
    if (params.orderNo) {
      list = list.filter((o) => includesKw(o.orderNo, String(params.orderNo)));
    }
    list = list.filter((o) =>
      matchTimeRange(o.createTime, params.startTime as string, params.endTime as string)
    );
    return ok(page(list, pageNum, pageSize));
  }

  const deliverDetailMatch = url.match(/^\/order\/deliver\/([^/]+)$/);
  if (method === 'get' && deliverDetailMatch) {
    const row = demoStore.orders.find((o) => o.id === deliverDetailMatch[1]);
    return row ? ok({ ...row }) : ok(null);
  }

  const deliverMatch = url.match(/^\/order\/deliver\/([^/]+)$/);
  if (method === 'put' && deliverMatch) {
    const row = demoStore.orders.find((o) => o.id === deliverMatch[1]);
    if (row) {
      row.orderStatus = ORDER_STATUS.SHIPPED;
      row.logisticsNo = String(body?.logisticsNo || 'SF0000000000');
      if (body?.remark) row.remark = String(body.remark);
    }
    return ok(null, '发货成功');
  }

  // ---------- 退款 ----------
  if (method === 'get' && url === '/order/refund/list') {
    let list = [...demoStore.refunds];
    if (params.orderNo) {
      list = list.filter((r) => includesKw(r.orderNo, String(params.orderNo)));
    }
    if (params.refundStatus) {
      list = list.filter((r) => r.refundStatus === params.refundStatus);
    }
    list = list.filter((r) =>
      matchTimeRange(r.applyTime, params.startTime as string, params.endTime as string)
    );
    return ok(page(list, pageNum, pageSize));
  }

  const refundDetailMatch = url.match(/^\/order\/refund\/([^/]+)$/);
  if (method === 'get' && refundDetailMatch && !url.includes('approve') && !url.includes('reject')) {
    const row = demoStore.refunds.find((r) => r.id === refundDetailMatch[1]);
    return row ? ok({ ...row }) : ok(null);
  }

  const refundApproveMatch = url.match(/^\/order\/refund\/([^/]+)\/approve$/);
  if (method === 'put' && refundApproveMatch) {
    const row = demoStore.refunds.find((r) => r.id === refundApproveMatch[1]);
    if (row) {
      row.refundStatus = REFUND_STATUS.APPROVED;
      row.auditRemark = body?.remark ? String(body.remark) : '审核通过';
    }
    return ok(null, '退款已通过');
  }

  const refundRejectMatch = url.match(/^\/order\/refund\/([^/]+)\/reject$/);
  if (method === 'put' && refundRejectMatch) {
    const row = demoStore.refunds.find((r) => r.id === refundRejectMatch[1]);
    if (row) {
      row.refundStatus = REFUND_STATUS.REJECTED;
      row.auditRemark = body?.remark ? String(body.remark) : '已拒绝';
    }
    return ok(null, '已拒绝退款');
  }

  // 库存列表、入库、出库、预警、流水走真实后端（/inventory/stock/**、/inventory/stockin/**、/inventory/stockout/**、/inventory/warn/**、/inventory/flow/**）

  if (method === 'get' && url === '/monitor/redis') {
    return ok({ ...demoRedisMonitor });
  }

  if (method === 'get' && url === '/monitor/server') {
    return ok({ ...demoServerMonitor });
  }

  if (method === 'get' && url === '/monitor/api') {
    const filtered = filterApiMonitor(
      demoApiMonitor,
      params.apiPath as string | undefined,
      params.status as string | undefined
    );
    return ok(filtered);
  }

  return null;
}
