import React from 'react';
import { Col, Row, Spin } from 'antd';
import { useOpenProfileModal } from '@/contexts';
import { basicInfoToProfileFormValues } from '../shared/utils';
import { useProfileInfoPage } from './hooks';
import {
  ProfileBasicCard,
  AccountSecurityCard,
  MyPermissionCard,
  ProfileStatCards,
  ProfileRecentLoginCard,
} from './components';
import dashboardStyles from '@/views/dashboard/styles.module.css';
import { PAGE_CARD_GUTTER } from '@/views/shared/pageLayoutConstants';
import styles from '../shared/styles.module.css';

const ProfileInfoPage: React.FC = () => {
  const page = useProfileInfoPage();
  const openProfileModal = useOpenProfileModal();

  return (
    <Spin spinning={page.loading}>
    <div className={`${styles.pageRoot} ${styles.pageRootInfo}`}>
      <section className={`${styles.rowBasic} ${styles.rowFull}`}>
        <ProfileBasicCard
          basicInfo={page.basicInfo}
          onEdit={() => openProfileModal(basicInfoToProfileFormValues(page.basicInfo))}
        />
      </section>

      <section className={dashboardStyles.rowStats}>
        <ProfileStatCards
          stats={page.workbenchStats}
          permissionInfo={page.permissionInfo}
          securityInfo={page.securityInfo}
        />
      </section>

      <section className={`${dashboardStyles.rowFlexSecondary} ${styles.rowFlexSplit}`}>
        <Row gutter={PAGE_CARD_GUTTER} className={dashboardStyles.gridRowFill}>
          <Col xs={24} xl={12} className={dashboardStyles.gridCol}>
            <div className={styles.profileLeftStack}>
              <AccountSecurityCard
                securityInfo={page.securityInfo}
                onLogoutAll={page.handleLogoutAllDevices}
              />
              <ProfileRecentLoginCard list={page.recentLoginLogs} />
            </div>
          </Col>
          <Col xs={24} xl={12} className={dashboardStyles.gridCol}>
            <MyPermissionCard permissionInfo={page.permissionInfo} />
          </Col>
        </Row>
      </section>
    </div>
    </Spin>
  );
};

export default ProfileInfoPage;
