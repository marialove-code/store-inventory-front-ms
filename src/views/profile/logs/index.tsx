import React from 'react';
import { Card } from 'antd';
import { useProfileLogsPage } from './hooks';
import { LoginLogSection, OperLogSection, OperLogDetailModal } from './components';
import styles from '../shared/styles.module.css';

const ProfileLogsPage: React.FC = () => {
  const page = useProfileLogsPage();

  return (
    <Card bordered={false} className={styles.pageCard}>
      <LoginLogSection
        list={page.filteredLoginLogs}
        searchParams={page.loginSearch}
        setSearchParams={page.setLoginSearch}
      />
      <OperLogSection
        list={page.filteredOperLogs}
        searchParams={page.operSearch}
        setSearchParams={page.setOperSearch}
        exportLoading={page.exportLoading}
        onExport={page.handleOperExport}
        onViewDetail={page.handleOperDetail}
      />
      <OperLogDetailModal
        open={page.operDetailOpen}
        record={page.operDetailRecord}
        onClose={() => page.setOperDetailOpen(false)}
      />
    </Card>
  );
};

export default ProfileLogsPage;
