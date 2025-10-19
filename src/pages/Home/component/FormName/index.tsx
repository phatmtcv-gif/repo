import { Form } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { Input } from '@/components/ui';

import styles from './FormName.module.scss';

export interface FormNameProps {
  name?: string;
  label?: string;
  placeholder?: string;
}

export function FormName({ name = 'fullName', label, placeholder }: FormNameProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const defaultLabel = formatMessage({ id: 'full_name_label' });
  const defaultPlaceholder = formatMessage({ id: 'full_name_placeholder' });
  return (
    <Form.Item
      className={styles.field}
      name={name}
      required={false}
      label={
        <span className={styles.label}>
          <span className={styles.labelText}>{label || defaultLabel}</span>
          <span className={styles.asterisk}>*</span>
        </span>
      }
      rules={[
        { required: true, message: formatMessage({ id: 'full_name_required' }) },
        {
          validator: (_, value) => {
            if (!value) return Promise.resolve();
            const v = (value ?? '').trim();
            if (v.length < 2) return Promise.reject(new Error(formatMessage({ id: 'full_name_min_length' })));
            return Promise.resolve();
          }
        }
      ]}
    >
      <Input aria-label={label || defaultLabel} placeholder={placeholder || defaultPlaceholder} inputSize='large' />
    </Form.Item>
  );
}

export default FormName;
