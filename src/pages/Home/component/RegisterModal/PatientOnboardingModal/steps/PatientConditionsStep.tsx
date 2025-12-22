import { Form, Select } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { CONDITION_FREQUENCY } from '../constants';

export function PatientConditionsStep(): React.ReactElement {
  const { formatMessage } = useIntl();

  return (
    <>
      <Form.Item
        label={formatMessage({ id: 'onboarding_respiratory_condition_label' })}
        name={['medicalConditions', 'respiratoryCondition']}
      >
        <Select
          placeholder={formatMessage({ id: 'onboarding_respiratory_condition_label' })}
          options={CONDITION_FREQUENCY}
          size='large'
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_food_drug_allergy_label' })}
        name={['medicalConditions', 'foodDrugAllergy']}
      >
        <Select
          placeholder={formatMessage({ id: 'onboarding_food_drug_allergy_label' })}
          options={CONDITION_FREQUENCY}
          size='large'
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_digestive_condition_label' })}
        name={['medicalConditions', 'digestiveCondition']}
      >
        <Select
          placeholder={formatMessage({ id: 'onboarding_digestive_condition_label' })}
          options={CONDITION_FREQUENCY}
          size='large'
        />
      </Form.Item>

      <Form.Item
        label={formatMessage({ id: 'onboarding_headache_frequency_label' })}
        name={['medicalConditions', 'headacheFrequency']}
      >
        <Select
          placeholder={formatMessage({ id: 'onboarding_headache_frequency_label' })}
          options={CONDITION_FREQUENCY}
          size='large'
        />
      </Form.Item>
    </>
  );
}

export default PatientConditionsStep;
