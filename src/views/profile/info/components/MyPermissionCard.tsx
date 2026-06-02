import { Card, Tag, Tree } from 'antd';
import { CaretRightOutlined } from '@ant-design/icons';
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
        <div className={styles.permissionRoleRow}>
          <span className={styles.permissionLabel}>角色名称</span>
          <div className={styles.permissionRoles}>
            {permissionInfo.roleNames.map((name) => (
              <Tag key={name} color="processing" bordered={false}>
                {name}
              </Tag>
            ))}
          </div>
        </div>

        <div className={styles.permissionDivider} />

        <div className={styles.permissionField}>
          <span className={styles.permissionLabel}>菜单权限</span>
          <div className={styles.menuTreeWrap}>
            <Tree
              treeData={permissionInfo.menuTree}
              defaultExpandAll
              selectable={false}
              showLine={false}
              blockNode
              switcherIcon={({ expanded }) => (
                <CaretRightOutlined className={styles.menuTreeSwitcher} rotate={expanded ? 90 : 0} />
              )}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
