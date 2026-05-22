import React from 'react';
import { Result, Button, Card, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';

const { Text } = Typography;

const NoPermissionPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card bordered={false} style={{ minHeight: 'calc(100vh - 56px)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Result
        status="403"
        title={<span style={{ color: '#333' }}>无权访问</span>}
        subTitle={
          <div style={{ textAlign: 'left' }}>
            <Text type="secondary">
              抱歉，你当前角色没有访问此页面的权限。
            </Text>
            <br />
            <Text type="secondary">
              请联系管理员分配权限后再试。
            </Text>
          </div>
        }
        extra={
          <Button type="primary" onClick={() => navigate('/')}>
            返回首页
          </Button>
        }
      />
    </Card>
  );
};

export default NoPermissionPage;