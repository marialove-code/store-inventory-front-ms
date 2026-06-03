import React from 'react';
import { Card } from 'antd';
import {
  LoginLogDetailModal,
  LoginLogSearchBar,
  LoginLogTable,
  LoginLogToolbar,
} from '@/views/system/loginlog/components';
import { useLoginLogPage } from '@/views/system/loginlog/hooks';
import loginLogStyles from '@/views/system/loginlog/styles.module.css';
import {
  OperLogDetailModal,
  OperLogSearchBar,
  OperLogTable,
  OperLogToolbar,
} from '@/views/system/operlog/components';
import { useOperLogPage } from '@/views/system/operlog/hooks';
import operLogStyles from '@/views/system/operlog/styles.module.css';
import profileStyles from '../shared/styles.module.css';

/** 个人中心 - 我的日志（列表与系统管理一致，接口为 /system/login/mylog/**） */
const ProfileLogsPage: React.FC = () => {
  const loginPage = useLoginLogPage({ scope: 'my' });
  const operPage = useOperLogPage({ scope: 'my' });

  return (
    <div className={profileStyles.pageRoot}>
      <Card
        title="登录日志"
        bordered={false}
        className={`${profileStyles.pageCard} ${profileStyles.section} ${loginLogStyles.pageCard}`}
      >
        <LoginLogSearchBar
          searchParams={loginPage.searchParams}
          setSearchParams={loginPage.setSearchParams}
          onSearch={loginPage.handleSearch}
          onReset={loginPage.handleReset}
          hideUserSearch
        />

        <LoginLogToolbar
          exportLoading={loginPage.exportLoading}
          canExport={loginPage.canExport}
          canClear={loginPage.canClear}
          onExport={loginPage.handleExport}
          onClear={loginPage.handleClear}
          onRefresh={loginPage.handleRefresh}
        />

        <LoginLogTable
          list={loginPage.list}
          loading={loginPage.loading}
          pagination={loginPage.pagination}
          onTableChange={loginPage.handleTableChange}
          onViewDetail={loginPage.handleViewDetail}
        />

        <LoginLogDetailModal
          open={loginPage.detailOpen}
          record={loginPage.detailRecord}
          onClose={() => loginPage.setDetailOpen(false)}
        />
      </Card>

      <Card
        title="操作日志"
        bordered={false}
        className={`${profileStyles.pageCard} ${profileStyles.section} ${operLogStyles.pageCard}`}
      >
        <OperLogSearchBar
          searchParams={operPage.searchParams}
          setSearchParams={operPage.setSearchParams}
          onSearch={operPage.handleSearch}
          onReset={operPage.handleReset}
          hideUserSearch
        />

        <OperLogToolbar
          exportLoading={operPage.exportLoading}
          canExport={operPage.canExport}
          onExport={operPage.handleExport}
          onRefresh={operPage.handleRefresh}
        />

        <OperLogTable
          list={operPage.list}
          loading={operPage.loading}
          pagination={operPage.pagination}
          onTableChange={operPage.handleTableChange}
          onViewDetail={operPage.handleViewDetail}
        />

        <OperLogDetailModal
          open={operPage.detailOpen}
          record={operPage.detailRecord}
          onClose={() => operPage.setDetailOpen(false)}
        />
      </Card>
    </div>
  );
};

export default ProfileLogsPage;
