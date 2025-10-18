import { Button, Form, message } from 'antd';
import React, { useState } from 'react';

import AppLogo from '../AppLogo/AppLogo';
import { FormName } from '../FormName/FormName';
import { FormPassword } from '../FormPassword/FormPassword';
import { FormPhone } from '../FormPhone/FormPhone';
import RegisterTabs, { RegisterRole } from '../RegisterTabs/RegisterTabs';
import styles from './RegisterCard.module.scss';

export interface RegisterPayload {
  role: RegisterRole;
  phone: string;
  fullName: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterCardProps {
  initialRole?: RegisterRole;
  onSuccess?: (payload: RegisterPayload & { role: RegisterRole }) => void;
}

export function RegisterCard({ initialRole, onSuccess }: RegisterCardProps): JSX.Element {
  const [form] = Form.useForm<RegisterPayload>();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<RegisterRole>(initialRole ?? 'patient');

  const onFinish = async (values: RegisterPayload) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    message.success('Tạo tài khoản thành công (giả lập)');
    // eslint-disable-next-line no-console
    console.log({ ...values, role });
    onSuccess?.({ ...values, role });
  };

  return (
    <div className={styles.card} role='dialog' aria-modal='true' aria-label='Đăng ký'>
      <div className={styles.header}>
        <AppLogo />
        <div className={styles.title}>Đăng ký</div>
        <p className={styles.helper}>
          Tạo tài khoản để sử dụng dịch vụ, kết nối dễ dàng với bác sĩ, nhà thuốc và nhận hỗ trợ chăm sóc sức khỏe thuận
          tiện hơn
        </p>
        <RegisterTabs
          value={role}
          onChange={(nextRole) => {
            setRole(nextRole);
            form.resetFields();
          }}
        />
      </div>

      <Form form={form} layout='vertical' onFinish={onFinish} scrollToFirstError>
        <FormPhone />
        {role === 'pharmacy' ? (
          <>
            <FormName name='pharmacyName' label='Tên nhà thuốc' placeholder='Nhập Họ tên của bạn' />
            <FormName name='representative' label='Người đại diện' placeholder='Nhập họ tên của bạn' />
          </>
        ) : (
          <FormName />
        )}
        <FormPassword />
        <Form.Item>
          <Button type='primary' htmlType='submit' block size='large' loading={loading}>
            Đăng ký
          </Button>
        </Form.Item>
      </Form>

      <div className={styles.footer}>
        Hoặc bạn đã có tài khoản{' '}
        <a className={styles.loginLink} href='#'>
          Đăng nhập
        </a>
      </div>
    </div>
  );
}

export default RegisterCard;
