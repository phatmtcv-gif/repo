import { Form, InputNumber, Select } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { BLOOD_TYPE_OPTIONS } from '../constants';

export function PatientPhysicalInfoStep(): React.ReactElement {
  const { formatMessage } = useIntl();

  return (
    <>
      <Form.Item
        label={formatMessage({ id: 'onboarding_weight_label' })}
        name={['physicalInfo', 'weight']}
      >
        <InputNumber
          placeholder={formatMessage({ id: 'onboarding_weight_label' })}
          min={1}
          max={500}
          addonAfter="kg"
          size="large"
          style={{ width: '100%' }}
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_height_label' })}
        name={['physicalInfo', 'height']}
      >
        <InputNumber
          placeholder={formatMessage({ id: 'onboarding_height_label' })}
          min={1}
          max={300}
          addonAfter="cm"
          size="large"
          style={{ width: '100%' }}
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_blood_type_label' })}
        name={['physicalInfo', 'bloodType']}
      >
        <Select
          placeholder={formatMessage({ id: 'onboarding_blood_type_label' })}
          options={BLOOD_TYPE_OPTIONS}
          size="large"
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_blood_pressure_high_label' })}
        name={['physicalInfo', 'bloodPressureSystolic']}
      >
        <InputNumber
          placeholder="120"
          min={50}
          max={250}
          size="large"
          style={{ width: '100%' }}
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_blood_pressure_low_label' })}
        name={['physicalInfo', 'bloodPressureDiastolic']}
      >
        <InputNumber
          placeholder="80"
          min={30}
          max={150}
          size="large"
          style={{ width: '100%' }}
        />
      </Form.Item>
    </>
  );
}

export default PatientPhysicalInfoStep;
