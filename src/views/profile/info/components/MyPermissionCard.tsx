import { useEffect, useState } from 'react';
import { Card, Tag, Tree } from 'antd';
import type { Key } from 'react';
import { CaretRightOutlined } from '@ant-design/icons';
import { DASHBOARD_CARD_STYLE } from '@/views/dashboard/constants';
import dashboardStyles from '@/views/dashboard/styles.module.css';
import type { ProfilePermissionInfo } from '../../shared/types';
import styles from '../../shared/styles.module.css';

interface MyPermissionCardProps {
  permissionInfo: ProfilePermissionInfo;
}

/** 默认展开顶级 + 一级目录，二级及以下保持折叠 */
function getTopAndFirstLevelExpandedKeys(menuTree: ProfilePermissionInfo['menuTree']) {
  const keys: string[] = [];
  menuTree.forEach((root) => {
    if (root.children?.length) {
      keys.push(String(root.key));
      root.children.forEach((first) => {
        if (first.children?.length) {
          keys.push(String(first.key));
        }
      });
    }
  });
  return keys;
}

export function MyPermissionCard({ permissionInfo }: MyPermissionCardProps) {
  const [expandedKeys, setExpandedKeys] = useState<Key[]>([]);

  // 菜单异步加载后 defaultExpandedKeys 不会再生效，需在数据就绪时同步展开
  useEffect(() => {
    if (permissionInfo.menuTree.length) {
      setExpandedKeys(getTopAndFirstLevelExpandedKeys(permissionInfo.menuTree));
    } else {
      setExpandedKeys([]);
    }
  }, [permissionInfo.menuTree]);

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
              expandedKeys={expandedKeys}
              onExpand={(keys) => setExpandedKeys(keys)}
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
