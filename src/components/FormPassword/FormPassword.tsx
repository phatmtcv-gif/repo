import { Form, Input } from 'antd';
import React from 'react';

import styles from './FormPassword.module.scss';

export function passwordsMatchValidator(getFieldValue: (name: string) => unknown) {
  return (_: unknown, value: string) => {
    if (!value || getFieldValue('password') === value) return Promise.resolve();
    return Promise.reject(new Error('Mật khẩu xác nhận không khớp'));
  };
}

export function FormPassword(): React.ReactElement {
  return (
    <div className={styles.group}>
      <Form.Item
        label='Mật khẩu'
        name='password'
        rules={[
          { required: true, message: 'Vui lòng nhập mật khẩu' },
          { min: 6, message: 'Mật khẩu phải có tối thiểu 6 ký tự' },
          { max: 150, message: 'Mật khẩu quá dài' },
          {
            validator: (_, value: string) => {
              if (!value) return Promise.resolve(); // required rule handles empty
              // Let min/max rules handle length-specific messages
              const allowedChars = /^[A-Za-z0-9!@#$%^&*._]+$/;
              return allowedChars.test(value) ? Promise.resolve() : Promise.reject(new Error('Mật khẩu phải hợp lệ'));
            }
          }
        ]}
      >
        <Input.Password aria-label='Mật khẩu' placeholder='Nhập mật khẩu của bạn' size='large' />
      </Form.Item>

      <Form.Item
        label='Xác nhận Mật khẩu'
        name='confirmPassword'
        dependencies={['password']}
        rules={[
          { required: true, message: 'Mật khẩu xác nhận không khớp' },
          ({ getFieldValue }) => ({ validator: passwordsMatchValidator(getFieldValue) })
        ]}
      >
        <Input.Password aria-label='Xác nhận mật khẩu' placeholder='Xác nhận lại mật khẩu của bạn' size='large' />
      </Form.Item>
    </div>
  );
}

export default FormPassword;
