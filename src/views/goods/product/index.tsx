import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useProductPage } from './hooks';
import { useAiProductSearch } from './hooks/useAiProductSearch';
import { AiProductSearchBar } from './components/ai';
import aiStyles from './components/ai/styles.module.css';
import {
  ProductSearchBar,
  ProductAdvancedSearch,
  ProductToolbar,
  ProductTable,
  ProductFormModal,
  ProductImportModal,
} from './components';
import styles from './styles.module.css';

const ProductListPage: React.FC = () => {
  const page = useProductPage();
  const aiSearch = useAiProductSearch({
    setSearchParams: page.setSearchParams,
    onSearch: page.handleSearch,
    setSorter: page.setSorter,
    applySemanticProducts: page.applySemanticProducts,
    clearSemanticOverride: page.clearSemanticOverride,
  });

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <AiProductSearchBar ai={aiSearch} />

      <div className={aiSearch.hideClassicKeyword ? aiStyles.hideClassicKeyword : undefined}>
        <ProductSearchBar
          searchParams={page.searchParams}
          setSearchParams={page.setSearchParams}
          categoryTree={page.categoryTree}
          brandOptions={page.brandOptions}
          advancedOpen={page.advancedOpen}
          setAdvancedOpen={page.setAdvancedOpen}
          onSearch={page.handleSearch}
          onReset={page.handleReset}
        />
      </div>

      {page.advancedOpen && (
        <ProductAdvancedSearch searchParams={page.searchParams} setSearchParams={page.setSearchParams} />
      )}

      <ProductToolbar
        canAdd={page.canAdd}
        canBatchDelete={page.canBatchDelete}
        canBatchShelf={page.canBatchShelf}
        canImport={page.canImport}
        canExport={page.canExport}
        selectedCount={page.selectedRowKeys.length}
        exportLoading={page.exportLoading}
        onAdd={page.handleAdd}
        onBatchDelete={page.handleBatchDelete}
        onBatchShelf={page.handleBatchShelf}
        onImportOpen={() => page.setImportModalOpen(true)}
        onExport={page.handleExport}
      />

      <ProductTable
        products={page.products}
        loading={page.loading}
        selectedRowKeys={page.selectedRowKeys}
        onSelectionChange={page.setSelectedRowKeys}
        pagination={page.pagination}
        onTableChange={page.handleTableChange}
        canEdit={page.canEdit}
        canShelf={page.canShelf}
        canDelete={page.canDelete}
        shelfLoadingId={page.shelfLoadingId}
        onEdit={page.handleEdit}
        onShelfChange={page.handleShelfChange}
        onDelete={page.handleDelete}
      />

      <ProductImportModal
        open={page.importModalOpen}
        importUploading={page.importUploading}
        templateLoading={page.templateLoading}
        onCancel={() => page.setImportModalOpen(false)}
        onDownloadTemplate={page.handleDownloadTemplate}
        beforeImportUpload={page.beforeImportUpload}
        handleImportUpload={page.handleImportUpload}
      />

      <ProductFormModal
        open={page.modalVisible}
        editingProduct={page.editingProduct}
        form={page.form}
        fileList={page.fileList}
        setFileList={page.setFileList}
        categoryTree={page.categoryTree}
        brandOptions={page.brandOptions}
        onOk={page.handleSave}
        onCancel={() => page.setModalVisible(false)}
        beforeImageUpload={page.beforeImageUpload}
        customImageUpload={page.customImageUpload}
      />
    </Card>
  );
};

export default ProductListPage;
