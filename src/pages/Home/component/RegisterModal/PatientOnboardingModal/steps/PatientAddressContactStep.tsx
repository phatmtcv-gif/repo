import { Form, Select } from 'antd';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { Input } from '@/components/ui';
import { useDistricts, useProvinces } from '@/hooks/services/location/useLocation';

import { MARITAL_STATUS_OPTIONS } from '../constants';

export function PatientAddressContactStep(): React.ReactElement {
  const { formatMessage } = useIntl();
  const form = Form.useFormInstance();
  const [selectedProvince, setSelectedProvince] = useState<string>();

  const { data: provinces } = useProvinces();
  const { data: districts } = useDistricts(selectedProvince);

  // Watch province changes and reset district
  const province = Form.useWatch(['addressContact', 'province'], form);

  useEffect(() => {
    if (province !== selectedProvince) {
      setSelectedProvince(province);
      // Reset district when province changes
      form.setFieldValue(['addressContact', 'district'], undefined);
    }
  }, [province, selectedProvince, form]);

  return (
    <>
      {/* Two Dropdowns in a Row: District/Ward and Province/City */}
      <Form.Item label={formatMessage({ id: 'onboarding_address_label' })}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {/* Left: District/Ward Dropdown */}
          <Form.Item name={['addressContact', 'district']} noStyle>
            <Select
              placeholder={formatMessage({ id: 'onboarding_district_label' })}
              options={districts?.map((d) => ({ label: d.name, value: d.id }))}
              size='large'
              disabled={!selectedProvince}
            />
          </Form.Item>

          {/* Right: Province/City Dropdown */}
          <Form.Item name={['addressContact', 'province']} noStyle>
            <Select
              placeholder={formatMessage({ id: 'onboarding_province_label' })}
              options={provinces?.map((p) => ({ label: p.name, value: p.id }))}
              size='large'
              onChange={setSelectedProvince}
            />
          </Form.Item>
        </div>
      </Form.Item>

      {/* Detailed Address Text Input */}
      <Form.Item name={['addressContact', 'currentAddress']}>
        <Input placeholder={formatMessage({ id: 'onboarding_detailed_address_label' })} inputSize='large' />
      </Form.Item>

      {/* Marital Status Dropdown */}
      <Form.Item
        label={formatMessage({ id: 'onboarding_marital_status_label' })}
        name={['addressContact', 'maritalStatus']}
      >
        <Select
          placeholder={formatMessage({ id: 'onboarding_marital_status_label' })}
          options={MARITAL_STATUS_OPTIONS}
          size='large'
        />
      </Form.Item>

      {/* Emergency Contact Name */}
      <Form.Item
        label={formatMessage({ id: 'onboarding_emergency_contact_name_label' })}
        name={['addressContact', 'emergencyContactName']}
      >
        <Input placeholder={formatMessage({ id: 'onboarding_emergency_contact_name_label' })} inputSize='large' />
      </Form.Item>

      {/* Emergency Contact Phone */}
      <Form.Item
        label={formatMessage({ id: 'onboarding_emergency_contact_phone_label' })}
        name={['addressContact', 'emergencyContactPhone']}
      >
        <Input placeholder={formatMessage({ id: 'onboarding_emergency_contact_phone_label' })} inputSize='large' />
      </Form.Item>
    </>
  );
}

export default PatientAddressContactStep;
