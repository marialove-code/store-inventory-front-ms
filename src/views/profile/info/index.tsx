import React from 'react';
import { Card, Col, Row } from 'antd';
import { useProfileInfoPage } from './hooks';
import {
  ProfileBasicCard,
  ProfileEditModal,
  AccountSecurityCard,
  ChangePasswordModal,
  MyPermissionCard,
  ProfileStatCards,
} from './components';
import styles from '../shared/styles.module.css';

const ProfileInfoPage: React.FC = () => {
  const page = useProfileInfoPage();

  return (
    <Card bordered={false} className={styles.pageCard}>
      <ProfileBasicCard
        basicInfo={page.basicInfo}
        onEdit={page.handleEditOpen}
        beforeAvatarUpload={page.beforeAvatarUpload}
      />

      <Row gutter={[16, 16]} className={`${styles.section} ${styles.equalHeightRow}`}>
        <Col xs={24} lg={12} className={styles.equalHeightCol}>
          <AccountSecurityCard
            securityInfo={page.securityInfo}
            onChangePassword={() => {
              page.pwdForm.resetFields();
              page.setPwdModalOpen(true);
            }}
            onLogoutAll={page.handleLogoutAllDevices}
          />
        </Col>
        <Col xs={24} lg={12} className={styles.equalHeightCol}>
          <MyPermissionCard permissionInfo={page.permissionInfo} />
        </Col>
      </Row>

      <ProfileStatCards stats={page.workbenchStats} />

      <ProfileEditModal
        open={page.editModalOpen}
        form={page.editForm}
        onOk={page.handleEditSave}
        onCancel={() => page.setEditModalOpen(false)}
      />

      <ChangePasswordModal
        open={page.pwdModalOpen}
        form={page.pwdForm}
        loading={page.pwdLoading}
        onOk={page.handleChangePassword}
        onCancel={() => page.setPwdModalOpen(false)}
      />
    </Card>
  );
};

export default ProfileInfoPage;
