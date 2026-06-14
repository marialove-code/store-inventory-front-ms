import React from 'react';
import { NoPermissionPage } from '@/components/common';
import {
  HistoryTable,
  RevenueBar,
  SaleDetailModal,
  SalesBillingModal,
} from './components';
import { useSalesPage } from './hooks';
import elderStyles from '../shared/elderStyles.module.css';
import '../shared/shopElderGlobal.css';
import pageStyles from './styles.module.css';

/** 记账员 - 销售开单（开单弹窗 + 销售流水） */
const ShopSalesPage: React.FC = () => {
  const vm = useSalesPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <div className={`shop-elder-home shop-sales-fill ${pageStyles.pageRoot}`}>
      <div className={pageStyles.revenueSection}>
        <RevenueBar
          className={pageStyles.revenueBar}
          todayRevenue={vm.todayRevenue}
          monthRevenue={vm.monthRevenue}
        />
      </div>
      <div className={pageStyles.tableSection}>
        <HistoryTable
          keyword={vm.keyword}
          saleYear={vm.saleYear}
          saleMonth={vm.saleMonth}
          saleDay={vm.saleDay}
          yearOptions={vm.yearOptions}
          monthOptions={vm.monthOptions}
          dayOptions={vm.dayOptions}
          loading={vm.loading}
          onKeywordChange={vm.setKeyword}
          onSaleYearChange={vm.setSaleYear}
          onSaleMonthChange={vm.setSaleMonth}
          onSaleDayChange={vm.setSaleDay}
          onSearch={vm.handleHistorySearch}
          onReset={vm.handleHistoryReset}
          onOpenBilling={vm.handleOpenBilling}
          records={vm.historyRecords}
          pagination={vm.historyPagination}
          onPageChange={vm.handlePageChange}
          onViewDetail={vm.handleViewDetail}
          onDelete={vm.handleDeleteRecord}
        />
      </div>
      <SalesBillingModal
        open={vm.billingOpen}
        form={vm.form}
        products={vm.products}
        productsLoading={vm.productsLoading}
        submitting={vm.submitting}
        totalAmount={vm.totalAmount}
        onSubmit={vm.handleSubmit}
        onCancel={vm.handleCloseBilling}
      />
      <SaleDetailModal
        open={vm.detailOpen}
        record={vm.detailRecord}
        onClose={() => vm.setDetailOpen(false)}
      />
    </div>
  );
};

export default ShopSalesPage;
