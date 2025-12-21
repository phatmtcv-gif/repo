import { Form, Select } from 'antd';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { Input } from '@/components/ui';
import { useDistricts, useProvinces, useWards } from '@/hooks/services/location/useLocation';

import { MARITAL_STATUS_OPTIONS } from '../constants';

export function PatientAddressContactStep(): React.ReactElement {
  const { formatMessage } = useIntl();
  const form = Form.useFormInstance();
  const [selectedProvince, setSelectedProvince] = useState<number>();
  const [selectedDistrict, setSelectedDistrict] = useState<number>();

  const { data: provinces } = useProvinces();
  const { data: districts } = useDistricts(selectedProvince);
  const { data: wards } = useWards(selectedProvince, selectedDistrict);

  // Watch province and district changes from form
  const province = Form.useWatch(['addressContact', 'province'], form);
  const district = Form.useWatch(['addressContact', 'district'], form);

  // Handle province change - reset district and ward
  useEffect(() => {
    if (province !== selectedProvince) {
      setSelectedProvince(province);
      // Reset district and ward when province changes
      form.setFieldValue(['addressContact', 'district'], undefined);
      form.setFieldValue(['addressContact', 'ward'], undefined);
      setSelectedDistrict(undefined);
    }
  }, [province, selectedProvince, form]);

  // Handle district change - reset ward
  useEffect(() => {
    if (district !== selectedDistrict) {
      setSelectedDistrict(district);
      // Reset ward when district changes
      form.setFieldValue(['addressContact', 'ward'], undefined);
    }
  }, [district, selectedDistrict, form]);

  return (
    <>
      {/* Province and District in 2-column Grid */}
      <Form.Item label={formatMessage({ id: 'onboarding_address_label' })}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {/* Province/City Dropdown */}
          <Form.Item name={['addressContact', 'province']} noStyle>
            <Select
              placeholder={formatMessage({ id: 'onboarding_province_label' })}
              options={provinces?.map((p) => ({ label: p.name, value: p.code }))}
              size='large'
            />
          </Form.Item>

          {/* District Dropdown */}
          <Form.Item name={['addressContact', 'district']} noStyle>
            <Select
              placeholder={formatMessage({ id: 'onboarding_district_label' })}
              options={districts?.map((d) => ({ label: d.name, value: d.code }))}
              size='large'
              disabled={!selectedProvince}
            />
          </Form.Item>
        </div>
      </Form.Item>

      {/* Ward/Commune Dropdown - Full Width */}
      <Form.Item name={['addressContact', 'ward']}>
        <Select
          placeholder={formatMessage({ id: 'onboarding_ward_label' })}
          options={wards?.map((w) => ({ label: w.name, value: w.code }))}
          size='large'
          disabled={!selectedDistrict}
        />
      </Form.Item>

      {/* Detailed Address Text Input - Full Width */}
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
