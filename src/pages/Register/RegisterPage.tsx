// 1. 导入必须在文件最顶部
import { useNavigate } from 'react-router-dom';
import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, MobileOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import brand from '../auth/authBrandShell.module.css';
import card from '../auth/authFormCard.module.css';
import ForkliftHeroIllustration from '../auth/ForkliftHeroIllustration';
import { AUTH_BRAND_SUBTITLE } from '../auth/authBrandSubtitle';
import request from '../../utils/request';

const { Text } = Typography;

type RegisterFormValues = {
  username: string;
  password: string;
  confirmPassword: string;
  phone?: string;
};

// 2. 组件内声明 navigate
export default function RegisterPage() {
  const [form] = Form.useForm<RegisterFormValues>();
  const navigate = useNavigate(); // ✅ 必须写在组件里

  const onFinish = async (values: RegisterFormValues) => {
    try {
      const params = {
        userName: values.username,
        password: values.password,
        phone: values.phone || '',
      };
  
      const res: any = await request.post('/sysUser/register', params);
  
      // 成功
      if (res.code === 0) {
        message.success('注册成功，即将跳转登录页');
        // 2秒后跳登录
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
      // 用户名已存在
      else if (res.code === 1001) {
        message.error(res.message || '用户名已存在');
      }
      // 其他错误
      else {
        message.error(res.message || '注册失败');
      }
  
    } catch (err: any) {
      message.error(err?.response?.data?.message || '注册失败，请稍后重试');
      console.error('注册接口异常：', err);
    }
  };

  return (
    <div className={brand.root}>
      <section className={brand.left} aria-label="品牌与场景展示">
        <div className={brand.leftInner}>
          <div className={brand.heroScene}>
            <ForkliftHeroIllustration />
          </div>
          <p className={brand.subtitle}>{AUTH_BRAND_SUBTITLE}</p>
        </div>
      </section>

      <section className={brand.right} aria-label="注册表单">
        <div className={card.card}>
          <div className={card.cardBody}>
            <h1 className={card.pageTitle}>创建账号</h1>
            <p className={card.pageDesc}>填写以下信息完成注册</p>

            <Form
              form={form}
              layout="vertical"
              size="large"
              onFinish={onFinish}
              requiredMark="optional"
            >
              {/* 用户名 */}
              <Form.Item
                name="username"
                label="用户名"
                rules={[
                  { required: true, message: '请输入用户名' },
                  { min: 3, max: 20, message: '长度3~20个字符' },
                  { pattern: /^[a-zA-Z0-9_]+$/, message: '仅支持字母、数字、下划线' }
                ]}
                hasFeedback
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="请输入用户名"
                  autoComplete="username"
                  allowClear
                  variant="outlined"
                />
              </Form.Item>

              {/* 密码 */}
              <Form.Item
                name="password"
                label="密码"
                rules={[
                  { required: true, message: '请输入密码' },
                  { min: 8, max: 20, message: '长度8~20位' },
                  { pattern: /^(?=.*[A-Za-z])(?=.*\d)/, message: '必须包含字母+数字' }
                ]}
                hasFeedback
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="8-20位，含字母+数字"
                  autoComplete="new-password"
                  variant="outlined"
                />
              </Form.Item>

              {/* 确认密码 */}
              <Form.Item
                name="confirmPassword"
                label="确认密码"
                dependencies={['password']}
                rules={[
                  { required: true, message: '请确认密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('两次密码输入不一致'));
                    }
                  })
                ]}
                hasFeedback
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="请再次输入密码"
                  autoComplete="new-password"
                  variant="outlined"
                />
              </Form.Item>

              {/* 手机号：非必填，填了才校验 */}
              <Form.Item
                name="phone"
                label="手机号"
                rules={[
                  { pattern: /^1[3-9]\d{9}$/, message: '请输入正确11位手机号' }
                ]}
                hasFeedback
              >
                <Input
                  prefix={<MobileOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="选填，请输入11位手机号"
                  maxLength={11}
                  allowClear
                  variant="outlined"
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 12 }}>
                <Button type="primary" htmlType="submit" className={card.submit} block>
                  注册
                </Button>
              </Form.Item>

              <div className={`${card.links} ${card.linksCenter}`}>
                <span>
                  <Text className={card.linkMuted}>已有账号？</Text>{' '}
                  <Link to="/login" className={card.linkAccent}>
                    返回登录
                  </Link>
                </span>
              </div>
            </Form>
          </div>
        </div>
      </section>
    </div>
  );
}