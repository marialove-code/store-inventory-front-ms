import type { ShopProduct } from '@/api';

export type { ShopProduct };

export interface ProductSearchParams {
  keyword: string;
}

export const initialProductSearchParams: ProductSearchParams = {
  keyword: '',
};
