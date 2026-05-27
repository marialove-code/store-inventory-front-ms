import React from 'react';
import { Col, Input, InputNumber, Row } from 'antd';
import styles from '../styles.module.css';

export interface ProductAdvancedSearchProps {
  searchParams: {
    productCode: string;
    minPrice?: number;
    maxPrice?: number;
  };
  setSearchParams: React.Dispatch<
    React.SetStateAction<{
      keyword: string;
      categoryId?: string;
      brandId?: string;
      shelfStatus?: number;
      minPrice?: number;
      maxPrice?: number;
      productCode: string;
    }>
  >;
}

const ProductAdvancedSearch: React.FC<ProductAdvancedSearchProps> = ({ searchParams, setSearchParams }) => (
  <Row gutter={16} className={styles.advancedSearch}>
    <Col span={6}>
      <Input
        placeholder="精确商品编码"
        allowClear
        value={searchParams.productCode}
        onChange={(e) => setSearchParams({ ...searchParams, productCode: e.target.value })}
      />
    </Col>
    <Col span={6}>
      <InputNumber
        placeholder="最低价"
        min={0}
        className={styles.fullWidth}
        value={searchParams.minPrice}
        onChange={(val) => setSearchParams({ ...searchParams, minPrice: val ?? undefined })}
      />
    </Col>
    <Col span={6}>
      <InputNumber
        placeholder="最高价"
        min={0}
        className={styles.fullWidth}
        value={searchParams.maxPrice}
        onChange={(val) => setSearchParams({ ...searchParams, maxPrice: val ?? undefined })}
      />
    </Col>
  </Row>
);

export default ProductAdvancedSearch;
