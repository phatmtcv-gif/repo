import { Form } from 'antd';
import React from 'react';
import { IntlShape, useIntl } from 'react-intl';

import { Input } from '@/components/ui';

import styles from './FormPassword.module.scss';

function passwordsMatchValidator(getFieldValue: (name: string) => unknown, formatMessage: IntlShape['formatMessage']) {
  return (_: unknown, value: string) => {
    if (!value || getFieldValue('password') === value) return Promise.resolve();
    return Promise.reject(new Error(formatMessage({ id: 'confirm_password_mismatch' })));
  };
}

export function FormPassword(): React.ReactElement {
  const { formatMessage } = useIntl();
  return (
    <div>
      <Form.Item
        required={false}
        label={
          <span className={styles.label}>
            <span className={styles.labelText}>{formatMessage({ id: 'password_label' })}</span>
            <span className={styles.asterisk}>*</span>
          </span>
        }
        name='password'
        rules={[
          { required: true, message: formatMessage({ id: 'password_required' }) },
          { min: 6, message: formatMessage({ id: 'password_min_length' }) },
          { max: 150, message: formatMessage({ id: 'password_max_length' }) },
          {
            validator: (_, value: string) => {
              if (!value) return Promise.resolve(); // required rule handles empty
              // Let min/max rules handle length-specific messages
              const allowedChars = /^[A-Za-z0-9!@#$%^&*._]+$/;
              return allowedChars.test(value)
                ? Promise.resolve()
                : Promise.reject(new Error(formatMessage({ id: 'password_invalid' })));
            }
          }
        ]}
      >
        <Input.Password
          aria-label={formatMessage({ id: 'password_label' })}
          placeholder={formatMessage({ id: 'password_placeholder' })}
          inputSize='large'
        />
      </Form.Item>

      <Form.Item
        style={{ marginBottom: 16 }}
        required={false}
        label={
          <span className={styles.label}>
            <span className={styles.labelText}>{formatMessage({ id: 'confirm_password_label' })}</span>
            <span className={styles.asterisk}>*</span>
          </span>
        }
        name='confirmPassword'
        dependencies={['password']}
        rules={[
          { required: true, message: formatMessage({ id: 'confirm_password_mismatch' }) },
          ({ getFieldValue }) => ({ validator: passwordsMatchValidator(getFieldValue, formatMessage) })
        ]}
      >
        <Input.Password
          aria-label={formatMessage({ id: 'confirm_password_label' })}
          placeholder={formatMessage({ id: 'confirm_password_placeholder' })}
          inputSize='large'
        />
      </Form.Item>
    </div>
  );
}

export default FormPassword;
