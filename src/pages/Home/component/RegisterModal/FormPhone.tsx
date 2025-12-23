import { Form } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { Input, Select } from '@/components/ui';

import styles from './FormPhone.module.scss';

export function normalizeVietnamPhone(raw?: string): string {
  if (!raw) return '';
  let value = raw.replace(/[\s.-]/g, '');

  // Handle international format: +84 followed by 9 digits
  if (/^\+84\d{9}$/.test(value)) {
    value = '0' + value.slice(3);
  }
  // Handle international format without +: 84 followed by 9 digits
  else if (/^84\d{9}$/.test(value)) {
    value = '0' + value.slice(2);
  }
  // Add leading 0 if missing and looks like a 9-digit Vietnamese number
  else if (
    /^(32|33|34|35|36|37|38|39|96|97|98|86|83|84|85|81|82|88|91|94|70|79|77|76|78|90|93|89|56|58|92|59|99)\d{7}$/.test(
      value
    )
  ) {
    value = '0' + value;
  }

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
      normalize={normalizeVietnamPhone}
      rules={[
        { required: true, message: formatMessage({ id: 'phone_number_invalid' }) },
        {
          validator: (_, value) => {
            if (!value) return Promise.resolve(); // let required rule handle empty
            const ok =
              /^0(32|33|34|35|36|37|38|39|96|97|98|86|83|84|85|81|82|88|91|94|70|79|77|76|78|90|93|89|56|58|92|59|99)\d{7}$/.test(
                value
              );
            return ok ? Promise.resolve() : Promise.reject(new Error(formatMessage({ id: 'phone_number_invalid' })));
          }
        }
      ]}
    >
      <div className={styles.phoneContainer}>
        <Select
          className={styles.countrySelect}
          options={[{ value: '+84', label: '+84' }]}
          value='+84'
          onChange={() => {}}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <Input
            aria-label={formatMessage({ id: 'phone_number_label' })}
            placeholder={formatMessage({ id: 'phone_number_placeholder' })}
            inputSize='large'
            className={styles.phoneInput}
            type='tel'
            style={{ width: '100%' }}
          />
        </div>
      </div>
    </Form.Item>
  );
}

export default FormPhone;
