import React from 'react';
import { Button, Input, Select, TreeSelect } from 'antd';
import { SearchOutlined, ReloadOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import type { CategoryTreeNode, BrandOption } from '../types';
import styles from '../styles.module.css';

const { Option } = Select;

export interface ProductSearchBarProps {
  searchParams: {
    keyword: string;
    categoryId?: string;
    brandId?: string;
    shelfStatus?: number;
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
  categoryTree: CategoryTreeNode[];
  brandOptions: BrandOption[];
  advancedOpen: boolean;
  setAdvancedOpen: (open: boolean) => void;
  onSearch: () => void;
  onReset: () => void;
}

const ProductSearchBar: React.FC<ProductSearchBarProps> = ({
  searchParams,
  setSearchParams,
  categoryTree,
  brandOptions,
  advancedOpen,
  setAdvancedOpen,
  onSearch,
  onReset,
}) => (
  <div className={styles.searchBar}>
    <Input
      placeholder="商品名称/编码"
      allowClear
      value={searchParams.keyword}
      onChange={(e) => setSearchParams({ ...searchParams, keyword: e.target.value })}
      onPressEnter={onSearch}
      className={styles.searchKeyword}
    />
    <TreeSelect
      placeholder="商品分类"
      allowClear
      treeData={categoryTree}
      value={searchParams.categoryId}
      onChange={(val) => setSearchParams({ ...searchParams, categoryId: val })}
      className={styles.searchCategory}
      treeDefaultExpandAll
    />
    <Select
      placeholder="品牌"
      allowClear
      className={styles.searchBrand}
      value={searchParams.brandId}
      onChange={(val) => setSearchParams({ ...searchParams, brandId: val })}
    >
      {brandOptions.map((b) => (
        <Option key={b.id} value={b.id}>
          {b.brandName}
        </Option>
      ))}
    </Select>
    <Select
      placeholder="上架状态"
      allowClear
      className={styles.searchShelf}
      value={searchParams.shelfStatus}
      onChange={(val) => setSearchParams({ ...searchParams, shelfStatus: val })}
    >
      <Option value={1}>已上架</Option>
      <Option value={0}>已下架</Option>
    </Select>
    <Button type="primary" icon={<SearchOutlined />} onClick={onSearch}>
      搜索
    </Button>
    <Button icon={<ReloadOutlined />} onClick={onReset}>
      重置
    </Button>
    <Button type="link" onClick={() => setAdvancedOpen(!advancedOpen)}>
      高级搜索 {advancedOpen ? <UpOutlined /> : <DownOutlined />}
    </Button>
  </div>
);

export default ProductSearchBar;
