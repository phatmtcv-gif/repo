import { Form, Input } from 'antd';
import React from 'react';

import styles from './FormPhone.module.scss';

export function normalizeVietnamPhone(raw?: string): string {
  if (!raw) return '';
  let value = raw.replace(/[\s.-]/g, '');
  if (value.startsWith('+84')) value = '0' + value.slice(3);
  if (value.startsWith('84')) value = '0' + value.slice(2);
  return value;
}

export function FormPhone(): React.ReactElement {
  return (
    <Form.Item
      className={styles.field}
      label='Số điện thoại'
      name='phone'
      rules={[
        { required: true, message: 'Số điện thoại không hợp lệ' },
        {
          validator: (_, value) => {
            if (!value) return Promise.resolve(); // let required rule handle empty
            const normalized = normalizeVietnamPhone(value);
            const ok = /^0\d{9,10}$/.test(normalized);
            return ok ? Promise.resolve() : Promise.reject(new Error('Số điện thoại không hợp lệ'));
          }
        }
      ]}
    >
      <Input aria-label='Số điện thoại' placeholder='Nhập số điện thoại của bạn' size='large' />
    </Form.Item>
  );
}

export default FormPhone;
