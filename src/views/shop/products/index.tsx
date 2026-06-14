import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { ProductToolbar, ProductTable, ProductFormModal, ProductSummaryBar } from './components';
import { useProductPage } from './hooks';
import elderStyles from '../shared/elderStyles.module.css';
import '../shared/shopElderGlobal.css';

/** 记账员 - 商品信息（货品台账） */
const ShopProductPage: React.FC = () => {
  const vm = useProductPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={`shop-elder-home ${elderStyles.sectionCard}`}>
      <div style={{ marginBottom: 16 }}>
        <ProductSummaryBar
          totalCostAmount={vm.totalCostAmount}
          totalSaleAmount={vm.totalSaleAmount}
        />
      </div>
      <ProductToolbar
        keyword={vm.keyword}
        onKeywordChange={vm.setKeyword}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
        onAdd={vm.handleAdd}
      />
      <ProductTable
        products={vm.products}
        loading={vm.loading}
        pagination={vm.pagination}
        onPageChange={vm.handlePageChange}
        onEdit={vm.handleEdit}
        onDelete={vm.handleDelete}
      />
      <ProductFormModal
        open={vm.modalVisible}
        mode={vm.modalMode}
        form={vm.form}
        confirmLoading={vm.saveLoading}
        onOk={vm.handleSave}
        onCancel={() => vm.setModalVisible(false)}
      />
    </Card>
  );
};

export default ShopProductPage;
