import { DatePicker, Form, Select } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { Input } from '@/components/ui';

import { GENDER_OPTIONS, OCCUPATION_OPTIONS } from '../constants';

export function PatientPersonalInfoStep(): React.ReactElement {
  const { formatMessage } = useIntl();

  return (
    <>
      <Form.Item
        label={formatMessage({ id: 'onboarding_gender_label' })}
        name={['personalInfo', 'gender']}
      >
        <Select
          placeholder={formatMessage({ id: 'onboarding_gender_label' })}
          options={GENDER_OPTIONS}
          size="large"
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_dob_label' })}
        name={['personalInfo', 'dateOfBirth']}
      >
        <DatePicker
          placeholder={formatMessage({ id: 'onboarding_dob_label' })}
          format="DD/MM/YYYY"
          size="large"
          style={{ width: '100%' }}
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_email_label' })}
        name={['personalInfo', 'email']}
      >
        <Input
          placeholder={formatMessage({ id: 'onboarding_email_label' })}
          inputSize="large"
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_occupation_label' })}
        name={['personalInfo', 'occupation']}
      >
        <Select
          placeholder={formatMessage({ id: 'onboarding_occupation_label' })}
          options={OCCUPATION_OPTIONS}
          size="large"
        />
      </Form.Item>
    </>
  );
}

export default PatientPersonalInfoStep;
