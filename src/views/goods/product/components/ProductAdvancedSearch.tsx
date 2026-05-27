import React from 'react';
import { Col, Input, InputNumber, Row } from 'antd';
import type { ProductSearchParams } from '../types';
import styles from '../styles.module.css';

export interface ProductAdvancedSearchProps {
  searchParams: ProductSearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<ProductSearchParams>>;
}

const ProductAdvancedSearch: React.FC<ProductAdvancedSearchProps> = ({ searchParams, setSearchParams }) => (
  <Row gutter={16} className={styles.advancedSearch}>
    <Col span={6}>
      <Input
        placeholder="精确商品编码"
        allowClear
        value={searchParams.productCode}
        onChange={(e) => setSearchParams((prev) => ({ ...prev, productCode: e.target.value }))}
      />
    </Col>
    <Col span={6}>
      <InputNumber
        placeholder="最低价"
        min={0}
        className={styles.fullWidth}
        value={searchParams.minPrice}
        onChange={(val) => setSearchParams((prev) => ({ ...prev, minPrice: val ?? undefined }))}
      />
    </Col>
    <Col span={6}>
      <InputNumber
        placeholder="最高价"
        min={0}
        className={styles.fullWidth}
        value={searchParams.maxPrice}
        onChange={(val) => setSearchParams((prev) => ({ ...prev, maxPrice: val ?? undefined }))}
      />
    </Col>
  </Row>
);

export default ProductAdvancedSearch;
