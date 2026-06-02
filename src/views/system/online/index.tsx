import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { OnlineToolbar, OnlineTable, RedisPanel } from './components';
import { useOnlinePage } from './hooks';
import styles from './styles.module.css';

const OnlineUserPage: React.FC = () => {
  const vm = useOnlinePage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <div className={styles.pageRoot}>
      <Card bordered={false} className={styles.pageCard}>
        <OnlineToolbar
          keyword={vm.searchParams.keyword}
          onKeywordChange={(keyword) => vm.setSearchParams({ keyword })}
          onSearch={vm.handleSearch}
          onReset={vm.handleReset}
        />
        <div className={styles.tableWrap}>
          <OnlineTable
            onlineUsers={vm.onlineUsers}
            loading={vm.loading}
            pagination={vm.pagination}
            canForceLogout={vm.canForceLogout}
            onPageChange={vm.loadOnlineUsers}
            onForceLogout={vm.handleForceLogout}
          />
        </div>
      </Card>
      {vm.canRedisList && (
        <RedisPanel
          redisInfo={vm.redisInfo}
          redisKeyList={vm.redisKeyList}
          redisSearch={vm.redisSearch}
          redisLoading={vm.redisLoading}
          redisPagination={vm.redisPagination}
          canRedisDelete={vm.canRedisDelete}
          onRedisSearchChange={vm.setRedisSearch}
          onRedisSearch={vm.handleRedisSearch}
          onRedisReset={vm.handleRedisReset}
          onRedisPageChange={vm.loadRedisPage}
          onDeleteRedisKey={vm.deleteRedisKey}
        />
      )}
    </div>
  );
};

export default OnlineUserPage;
