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
            const ok =
              /^0(32|33|34|35|36|37|38|39|96|97|98|86|83|84|85|81|82|88|91|94|70|79|77|76|78|90|93|89|56|58|92|59|99)\d{7}$/.test(
                normalized
              );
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
        type='tel'
      />
    </Form.Item>
  );
}

export default FormPhone;
