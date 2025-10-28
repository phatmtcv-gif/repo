import { Form } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { Input, Select } from '@/components/ui';
import { useSpecialties } from '@/hooks';
import { normalizeInteger } from '@/pages/Home/component/validation';

import styles from './StepSpecialty.module.scss';

export interface StepSpecialtyProps {
  onValidChange?: (valid: boolean) => void;
  onFormDataChange?: (data: { specialty_id: number; years_of_exp: number } | null) => void;
}

export function StepSpecialty({ onValidChange, onFormDataChange }: StepSpecialtyProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();
  const { specialties } = useSpecialties();
  const specialty_id = Form.useWatch('specialty_id', form);
  const experience = Form.useWatch('experience', form);

  // Map specialties to options format
  const options = React.useMemo(
    () =>
      specialties.map((spec) => ({
        value: spec.id,
        label: spec.name
      })),
    [specialties]
  );

  React.useEffect(() => {
    const n = normalizeInteger(experience);
    const valid = Boolean(specialty_id) && n !== null && n <= 60;
    onValidChange?.(valid);

    // Notify parent of form data changes
    if (specialty_id && n !== null && n <= 60) {
      onFormDataChange?.({ specialty_id: Number(specialty_id), years_of_exp: n });
    } else {
      onFormDataChange?.(null);
    }
  }, [specialty_id, experience, onValidChange, onFormDataChange]);

  return (
    <Form form={form} layout='vertical'>
      <Form.Item
        label={formatMessage({ id: 'specialty_label' })}
        name='specialty_id'
        rules={[{ required: true, message: formatMessage({ id: 'specialty_required' }) }]}
      >
        <Select
          className={styles.select}
          placeholder={formatMessage({ id: 'specialty_placeholder' })}
          options={options}
        />
      </Form.Item>
      <Form.Item
        label={formatMessage({ id: 'experience_years_label' })}
        name='experience'
        rules={[
          {
            validator: (_, v) => {
              // Handle required validation
              if (!v || v === '' || v === null || v === undefined) {
                return Promise.reject(new Error(formatMessage({ id: 'experience_required' })));
              }

              // Handle invalid value validation
              const n = normalizeInteger(v);
              if (n === null || n > 60) {
                return Promise.reject(new Error(formatMessage({ id: 'experience_invalid' })));
              }

              return Promise.resolve();
            }
          }
        ]}
      >
        <Input
          type='number'
          min={0}
          max={60}
          step={1}
          placeholder={formatMessage({ id: 'experience_placeholder' })}
          style={{ width: '100%' }}
        />
      </Form.Item>
    </Form>
  );
}

export default StepSpecialty;
