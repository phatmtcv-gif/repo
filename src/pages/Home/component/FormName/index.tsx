import { Form } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { Input } from '@/components/ui';

import styles from './FormName.module.scss';

export interface FormNameProps {
  name?: string;
  label?: string;
  placeholder?: string;
  requiredMessageId?: string;
}

export function FormName({
  name = 'fullName',
  label,
  placeholder,
  requiredMessageId
}: FormNameProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const defaultLabel = formatMessage({ id: 'full_name_label' });
  const defaultPlaceholder = formatMessage({ id: 'full_name_placeholder' });
  const requiredMessage = requiredMessageId
    ? formatMessage({ id: requiredMessageId as never })
    : formatMessage({ id: 'full_name_required' });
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
        { required: true, message: requiredMessage },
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
