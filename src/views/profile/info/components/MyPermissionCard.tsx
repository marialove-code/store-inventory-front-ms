import { Card, Space, Tag, Tree, Typography } from 'antd';
import { SAAS_CARD_STYLE } from '@/constants';
import type { ProfilePermissionInfo } from '../../shared/types';
import styles from '../../shared/styles.module.css';

interface MyPermissionCardProps {
  permissionInfo: ProfilePermissionInfo;
}

export function MyPermissionCard({ permissionInfo }: MyPermissionCardProps) {
  return (
    <Card title="我的权限" variant="borderless" style={SAAS_CARD_STYLE}>
      <Typography.Text type="secondary">角色名称</Typography.Text>
      <div className={styles.permissionRoles}>
        <Space wrap>
          {permissionInfo.roleNames.map((name) => (
            <Tag key={name} color="processing">
              {name}
            </Tag>
          ))}
        </Space>
      </div>

      <Typography.Text type="secondary">菜单权限</Typography.Text>
      <div className={styles.menuTreeWrap}>
        <Tree treeData={permissionInfo.menuTree} defaultExpandAll selectable={false} showLine blockNode />
      </div>
    </Card>
  );
}
