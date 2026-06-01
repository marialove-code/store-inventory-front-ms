import { Card, Space, Tag, Tree, Typography } from 'antd';
import { DASHBOARD_CARD_STYLE } from '@/views/dashboard/constants';
import dashboardStyles from '@/views/dashboard/styles.module.css';
import type { ProfilePermissionInfo } from '../../shared/types';
import styles from '../../shared/styles.module.css';

interface MyPermissionCardProps {
  permissionInfo: ProfilePermissionInfo;
}

export function MyPermissionCard({ permissionInfo }: MyPermissionCardProps) {
  return (
    <Card
      title="我的权限"
      variant="borderless"
      style={DASHBOARD_CARD_STYLE}
      className={`${dashboardStyles.panelCard} ${styles.permissionPanel}`}
    >
      <div className={styles.permissionBody}>
        <Typography.Text type="secondary" className={styles.permissionLabel}>
          角色名称
        </Typography.Text>
        <div className={styles.permissionRoles}>
          <Space wrap size={[6, 6]}>
            {permissionInfo.roleNames.map((name) => (
              <Tag key={name} color="processing">
                {name}
              </Tag>
            ))}
          </Space>
        </div>

        <Typography.Text type="secondary" className={styles.permissionLabel}>
          菜单权限
        </Typography.Text>
        <div className={styles.menuTreeWrap}>
          <Tree
            treeData={permissionInfo.menuTree}
            defaultExpandAll
            selectable={false}
            showLine
            blockNode
          />
        </div>
      </div>
    </Card>
  );
}
