import { create } from 'zustand';
import dayjs from 'dayjs';
import type { KeeperProduct, KeeperSaleRecord } from './types';
import { DEFAULT_STOCK_WARN } from './utils';

let productSeq = 10;
let recordSeq = 100;

function nextProductId() {
  productSeq += 1;
  return `p${productSeq}`;
}

function nextRecordId() {
  recordSeq += 1;
  return `r${recordSeq}`;
}

const initialProducts: KeeperProduct[] = [
  {
    id: 'p1',
    productName: '全合成机油 5W-30',
    productCode: 'OIL-5W30-4L',
    spec: '4L/桶',
    costPrice: 45,
    salePrice: 68,
    stock: 25,
    stockWarn: 10,
  },
  {
    id: 'p2',
    productName: '实心胎 650-10',
    productCode: 'TIRE-650-10',
    spec: '650-10',
    costPrice: 120,
    salePrice: 180,
    stock: 8,
    stockWarn: 10,
  },
  {
    id: 'p3',
    productName: '机油滤芯 LF-01',
    productCode: 'FILTER-LF01',
    spec: 'LF-01',
    costPrice: 15,
    salePrice: 28,
    stock: 5,
    stockWarn: 10,
  },
  {
    id: 'p4',
    productName: '刹车蹄片套装',
    productCode: 'BRAKE-PAD-SET',
    spec: '通用型',
    costPrice: 38,
    salePrice: 58,
    stock: 18,
    stockWarn: 8,
  },
  {
    id: 'p5',
    productName: '液压油 46#',
    productCode: 'HYD-46-18L',
    spec: '18L/桶',
    costPrice: 55,
    salePrice: 78,
    stock: 12,
    stockWarn: 10,
  },
];

function buildInitialRecords(): KeeperSaleRecord[] {
  const today = dayjs();
  const items: Array<Omit<KeeperSaleRecord, 'id'>> = [
    {
      productId: 'p1',
      productName: '全合成机油 5W-30',
      salePrice: 68,
      quantity: 2,
      totalAmount: 136,
      saleTime: today.hour(10).minute(20).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p3',
      productName: '机油滤芯 LF-01',
      salePrice: 28,
      quantity: 3,
      totalAmount: 84,
      saleTime: today.hour(11).minute(5).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p2',
      productName: '实心胎 650-10',
      salePrice: 180,
      quantity: 1,
      totalAmount: 180,
      saleTime: today.hour(14).minute(30).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p4',
      productName: '刹车蹄片套装',
      salePrice: 58,
      quantity: 2,
      totalAmount: 116,
      saleTime: today.subtract(1, 'day').hour(16).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p1',
      productName: '全合成机油 5W-30',
      salePrice: 68,
      quantity: 4,
      totalAmount: 272,
      saleTime: today.subtract(2, 'day').hour(9).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p5',
      productName: '液压油 46#',
      salePrice: 78,
      quantity: 2,
      totalAmount: 156,
      saleTime: today.subtract(5, 'day').format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p2',
      productName: '实心胎 650-10',
      salePrice: 180,
      quantity: 2,
      totalAmount: 360,
      saleTime: today.subtract(15, 'day').format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p3',
      productName: '机油滤芯 LF-01',
      salePrice: 28,
      quantity: 5,
      totalAmount: 140,
      saleTime: today.subtract(40, 'day').format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p1',
      productName: '全合成机油 5W-30',
      salePrice: 68,
      quantity: 6,
      totalAmount: 408,
      saleTime: today.subtract(80, 'day').format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p4',
      productName: '刹车蹄片套装',
      salePrice: 58,
      quantity: 3,
      totalAmount: 174,
      saleTime: today.subtract(120, 'day').format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p5',
      productName: '液压油 46#',
      salePrice: 78,
      quantity: 1,
      totalAmount: 78,
      saleTime: today.subtract(200, 'day').format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      productId: 'p1',
      productName: '全合成机油 5W-30',
      salePrice: 68,
      quantity: 3,
      totalAmount: 204,
      saleTime: today.subtract(300, 'day').format('YYYY-MM-DD HH:mm:ss'),
    },
  ];

  return items.map((item, index) => ({
    ...item,
    id: `r${index + 1}`,
  }));
}

export interface AddProductPayload {
  productName: string;
  costPrice: number;
  salePrice: number;
  stock: number;
}

export interface RestockProductPayload {
  receiptQty: number;
  costPrice: number;
  salePrice: number;
}

export interface CreateSalePayload {
  productId: string;
  quantity: number;
  /** 本次开单销售单价，未传则使用商品台账售价 */
  salePrice?: number;
}

interface KeeperShopState {
  products: KeeperProduct[];
  records: KeeperSaleRecord[];
  addProduct: (payload: AddProductPayload) => void;
  restockProduct: (id: string, payload: RestockProductPayload) => void;
  createSale: (payload: CreateSalePayload) => { ok: true } | { ok: false; message: string };
}

export const useKeeperShopStore = create<KeeperShopState>((set, get) => ({
  products: initialProducts,
  records: buildInitialRecords(),

  addProduct: (payload) => {
    const id = nextProductId();
    const product: KeeperProduct = {
      id,
      productName: payload.productName.trim(),
      productCode: id.toUpperCase(),
      spec: '—',
      costPrice: payload.costPrice,
      salePrice: payload.salePrice,
      stock: payload.stock,
      stockWarn: DEFAULT_STOCK_WARN,
    };
    set((state) => ({ products: [product, ...state.products] }));
  },

  restockProduct: (id, payload) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id
          ? {
              ...p,
              stock: p.stock + payload.receiptQty,
              costPrice: payload.costPrice,
              salePrice: payload.salePrice,
            }
          : p
      ),
    }));
  },

  createSale: (payload) => {
    const state = get();
    const product = state.products.find((p) => p.id === payload.productId);
    if (!product) {
      return { ok: false, message: '商品不存在' };
    }
    if (payload.quantity < 1) {
      return { ok: false, message: '数量至少为 1' };
    }
    if (product.stock < payload.quantity) {
      return { ok: false, message: `库存不足，当前库存 ${product.stock} 件` };
    }

    const unitPrice =
      payload.salePrice != null && payload.salePrice >= 0
        ? Number(payload.salePrice)
        : product.salePrice;
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      return { ok: false, message: '销售单价无效' };
    }

    const totalAmount = Number((unitPrice * payload.quantity).toFixed(2));
    const record: KeeperSaleRecord = {
      id: nextRecordId(),
      productId: product.id,
      productName: product.productName,
      salePrice: unitPrice,
      quantity: payload.quantity,
      totalAmount,
      saleTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
    };

    set({
      products: state.products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - payload.quantity } : p
      ),
      records: [record, ...state.records],
    });

    return { ok: true };
  },
}));
