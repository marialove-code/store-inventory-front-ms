import type { Rule } from 'antd/es/form';

/**
 * 中国大陆手机号：1 开头，第二位 3-9，共 11 位数字。
 */
export const MOBILE_CN_REGEX = /^1[3-9]\d{9}$/;

/** 用户名：非空校验 */
export const usernameRules: Rule[] = [
  { required: true, message: '请输入用户名' },
  { whitespace: true, message: '用户名不能只包含空格' },
];

/** 密码：非空 + 至少 6 位 */
export const passwordRules: Rule[] = [
  { required: true, message: '请输入密码' },
  { min: 6, message: '密码长度至少为 6 位' },
];

/** 手机号：非空 + 格式 */
export const phoneRules: Rule[] = [
  { required: true, message: '请输入手机号' },
  {
    pattern: MOBILE_CN_REGEX,
    message: '请输入正确的中国大陆手机号（11 位）',
  },
];

/**
 * 确认密码：与指定字段一致（用于注册页与 password 字段对比）。
 */
export const confirmPasswordRules =
  (passwordFieldName: string = 'password'): Rule[] =>
  [
    { required: true, message: '请再次输入密码' },
    ({ getFieldValue }) => ({
      validator(_: unknown, value: string) {
        if (!value || getFieldValue(passwordFieldName) === value) {
          return Promise.resolve();
        }
        return Promise.reject(new Error('两次输入的密码不一致'));
      },
    }),
  ];
