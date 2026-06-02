import React from 'react';
import { Button, Col, Row, Spin } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { NoPermissionPage } from '@/components/common';
import { useApiMonitorPage } from './hooks';
import {
  ApiSearchBar,
  ApiSummaryCards,
  ApiTrendChart,
  ApiPerfTable,
  ApiResponseDistribution,
  ApiDetailModal,
} from './components';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import styles from '../shared/styles.module.css';

const ApiMonitorPage: React.FC = () => {
  const page = useApiMonitorPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <div className={`${styles.pageRoot} ${styles.pageRootApi}`}>
      <header className={styles.apiToolbar}>
        <ApiSearchBar
          searchParams={page.searchParams}
          setSearchParams={page.setSearchParams}
          onSearch={page.handleSearch}
          onReset={page.handleReset}
        />
        <Button
          type="primary"
          icon={<ReloadOutlined />}
          loading={page.loading}
          onClick={() => page.loadData()}
          className={styles.apiToolbarRefresh}
        >
          刷新数据
        </Button>
      </header>
      <Spin spinning={page.loading} wrapperClassName={styles.pageSpin}>
        <section className={styles.rowStats}>
          <ApiSummaryCards
            summary={page.data.summary}
            requestTrend={page.data.requestTrend}
            apiList={page.data.apiList ?? []}
          />
        </section>
        <section className={styles.rowFlexPrimary}>
          <Row gutter={PAGE_CARD_GUTTER} className={`${styles.gridRow} ${styles.gridRowFill}`}>
            <Col xs={24} lg={12} className={styles.gridCol}>
              <ApiTrendChart trendChartOption={page.trendChartOption} />
            </Col>
            <Col xs={24} lg={12} className={styles.gridCol}>
              <ApiResponseDistribution list={page.data.apiList ?? []} />
            </Col>
          </Row>
        </section>
        <section className={styles.rowFlexSecondary}>
          <ApiPerfTable
            list={page.data.apiList ?? []}
            loading={page.loading}
            onViewDetail={page.handleViewDetail}
            showDistribution={false}
          />
        </section>
      </Spin>
      <ApiDetailModal
        open={page.detailOpen}
        record={page.detailRecord}
        onClose={() => page.setDetailOpen(false)}
      />
    </div>
  );
};

export default ApiMonitorPage;
