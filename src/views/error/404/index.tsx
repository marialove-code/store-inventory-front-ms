import { Button, Result } from 'antd';
import { useNavigate } from 'react-router-dom';

/** 404 占位页（路由兜底前可单独挂载） */
export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Result
      status="404"
      title="页面不存在"
      subTitle="请检查地址或返回工作台"
      extra={
        <Button type="primary" onClick={() => navigate('/index')}>
          返回工作台
        </Button>
      }
    />
  );
}
