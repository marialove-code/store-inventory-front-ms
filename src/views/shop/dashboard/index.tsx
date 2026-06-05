import React from 'react';

import { Col, Row, Spin } from 'antd';

import { NoPermissionPage } from '@/components/common';

import { usePermission } from '@/hooks';

import { PERMISSIONS } from '@/constants';

import {

  HotTop5,

  QuickActions,

  RevenueSummary,

  StockWarnList,

  TodayOverview,

} from './components';

import { useHomePage, useShopChartOptions } from './hooks';

import homeStyles from './home.module.css';
import pageStyles from './styles.module.css';
import '../shared/shopElderGlobal.css';



/** 记账员首页（门店销售 - 门店看板） */

const ShopDashboardPage: React.FC = () => {

  const canList = usePermission(PERMISSIONS.SHOP_RECORD.LIST);

  const page = useHomePage(canList);

  const charts = useShopChartOptions(page.hotTop5);

  if (!canList) {
    return <NoPermissionPage />;
  }

  return (
    <Spin spinning={page.loading}>
    <div className={`shop-elder-home ${pageStyles.pageRoot} ${homeStyles.elderHome}`}>

      <div className={pageStyles.rowQuick}>

        <QuickActions />

      </div>



      <section className={pageStyles.rowCards}>

        <div className={pageStyles.rowHalf}>

          <Row gutter={[16, 16]} className={pageStyles.gridRowFill}>

            <Col xs={24} md={12} className={pageStyles.gridColStretch}>

              <TodayOverview stats={page.todayStats} todayProfit={page.todayProfit} />

            </Col>

            <Col xs={24} md={12} className={pageStyles.gridColStretch}>

              <RevenueSummary

                monthRevenue={page.monthRevenue}

                quarterRevenue={page.quarterRevenue}

                yearRevenue={page.yearRevenue}

                selectedYear={page.selectedYear}

                yearOptions={page.yearOptions}

                onYearChange={page.setSelectedYear}

              />

            </Col>

          </Row>

        </div>

        <div className={pageStyles.rowHalf}>

          <Row gutter={[16, 16]} className={pageStyles.gridRowFill}>

            <Col xs={24} md={12} className={pageStyles.gridColStretch}>

              <HotTop5 option={charts.hotBarOption} empty={page.hotTop5.length === 0} />

            </Col>

            <Col xs={24} md={12} className={pageStyles.gridColStretch}>

              <StockWarnList list={page.warnProducts} />

            </Col>

          </Row>

        </div>

      </section>

    </div>
    </Spin>
  );
};



export default ShopDashboardPage;

