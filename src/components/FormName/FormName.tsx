import { Form, Input } from 'antd';
import React from 'react';

import styles from './FormName.module.scss';

export interface FormNameProps {
  name?: string;
  label?: string;
  placeholder?: string;
}

export function FormName({
  name = 'fullName',
  label = 'Họ và tên',
  placeholder = 'Nhập họ tên của bạn'
}: FormNameProps): React.ReactElement {
  return (
    <Form.Item
      className={styles.field}
      label={label}
      name={name}
      rules={[
        { required: true, message: 'Vui lòng nhập họ và tên' },
        {
          validator: (_, value) => {
            if (!value) return Promise.resolve();
            const v = (value ?? '').trim();
            if (v.length < 2) return Promise.reject(new Error('Vui lòng nhập họ và tên'));
            return Promise.resolve();
          }
        }
      ]}
    >
      <Input aria-label={label} placeholder={placeholder} size='large' />
    </Form.Item>
  );
}

export default FormName;
