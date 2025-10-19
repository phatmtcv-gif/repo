import { Form } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { Input } from '@/components/ui';

import styles from './FormPhone.module.scss';

export function normalizeVietnamPhone(raw?: string): string {
  if (!raw) return '';
  let value = raw.replace(/[\s.-]/g, '');
  if (value.startsWith('+84')) value = '0' + value.slice(3);
  if (value.startsWith('84')) value = '0' + value.slice(2);
  return value;
}

export function FormPhone(): React.ReactElement {
  const { formatMessage } = useIntl();
  return (
    <Form.Item
      className={styles.field}
      required={false}
      label={
        <span className={styles.label}>
          <span className={styles.labelText}>{formatMessage({ id: 'phone_number_label' })}</span>
          <span className={styles.asterisk}>*</span>
        </span>
      }
      name='phone'
      rules={[
        { required: true, message: formatMessage({ id: 'phone_number_invalid' }) },
        {
          validator: (_, value) => {
            if (!value) return Promise.resolve(); // let required rule handle empty
            const normalized = normalizeVietnamPhone(value);
            const ok = /^0\d{9,10}$/.test(normalized);
            return ok ? Promise.resolve() : Promise.reject(new Error(formatMessage({ id: 'phone_number_invalid' })));
          }
        }
      ]}
    >
      <Input
        aria-label={formatMessage({ id: 'phone_number_label' })}
        placeholder={formatMessage({ id: 'phone_number_placeholder' })}
        inputSize='large'
        className={styles.input}
      />
    </Form.Item>
  );
}

export default FormPhone;
