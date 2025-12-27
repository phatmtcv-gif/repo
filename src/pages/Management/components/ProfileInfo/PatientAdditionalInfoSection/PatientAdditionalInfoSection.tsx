import { Form, Input, Select } from 'antd';
import type { FormInstance } from 'antd';
import { useEffect, useMemo } from 'react';

import { useMeAtom } from '@/atoms';
import type { PatientProfile } from '@/types/user';
import { ROLES } from '@/utils';
import provincesData from '@/utils/provinces.json';

import styles from './PatientAdditionalInfoSection.module.scss';

interface Province {
  name: string;
  code: number;
  districts: District[];
}

interface District {
  name: string;
  code: number;
  wards: Ward[];
}

interface Ward {
  name: string;
  code: number;
}

interface PatientAdditionalInfoSectionProps {
  form: FormInstance;
}

const MARITAL_STATUS_OPTIONS = [
  { value: 'single', label: 'Độc thân' },
  { value: 'married', label: 'Đã kết hôn' }
];

export default function PatientAdditionalInfoSection({ form }: PatientAdditionalInfoSectionProps) {
  const { meInfo } = useMeAtom();

  // Watch form values - use as source of truth for cascading dropdowns
  const addressCode = Form.useWatch('address_code', form);
  const selectedProvinceCode = addressCode?.province_code;
  const selectedDistrictCode = addressCode?.district_code;

  const provinces = useMemo(() => provincesData as Province[], []);

  const provinceOptions = useMemo(
    () =>
      provinces.map((province) => ({
        label: province.name,
        value: province.code
      })),
    [provinces]
  );

  const selectedProvince = useMemo(
    () => provinces.find((p) => p.code === selectedProvinceCode),
    [provinces, selectedProvinceCode]
  );

  const districtOptions = useMemo(
    () =>
      selectedProvince?.districts.map((district) => ({
        label: district.name,
        value: district.code
      })) || [],
    [selectedProvince]
  );

  const selectedDistrict = useMemo(
    () => selectedProvince?.districts.find((d) => d.code === selectedDistrictCode),
    [selectedProvince, selectedDistrictCode]
  );

  const wardOptions = useMemo(
    () =>
      selectedDistrict?.wards.map((ward) => ({
        label: ward.name,
        value: ward.code
      })) || [],
    [selectedDistrict]
  );

  useEffect(() => {
    if (meInfo && meInfo.role === ROLES.PATIENT) {
      const patientInfo = meInfo as PatientProfile;

      form.setFieldsValue({
        address_code: patientInfo.address_code
          ? {
              province_code: patientInfo.address_code.province_code,
              district_code: patientInfo.address_code.district_code,
              ward_code: patientInfo.address_code.ward_code,
              street_info: patientInfo.address_code.street_info
            }
          : undefined,
        occupation: patientInfo.occupation,
        marital_status: patientInfo.marital_status,
        emergency_contact_name: patientInfo.emergency_contact_name,
        emergency_contact_phone: patientInfo.emergency_contact_phone
      });
    }
  }, [meInfo, form]);

  const handleProvinceChange = (value: number) => {
    const currentAddressCode = form.getFieldValue('address_code') || {};
    form.setFieldsValue({
      address_code: {
        ...currentAddressCode,
        province_code: value,
        district_code: undefined,
        ward_code: undefined
      }
    });
  };

  const handleDistrictChange = (value: number) => {
    const currentAddressCode = form.getFieldValue('address_code') || {};
    form.setFieldsValue({
      address_code: {
        ...currentAddressCode,
        district_code: value,
        ward_code: undefined
      }
    });
  };

  if (meInfo?.role !== ROLES.PATIENT) {
    return null;
  }

  return (
    <div className={styles.section}>
      <div className={styles.formContainer}>
        {/* <h3 className={styles.title}>Thông tin bổ sung</h3> */}

        <Form.Item name='occupation' label='Nghề nghiệp hiện tại?'>
          <Input placeholder='Nhập nghề nghiệp của bạn' size='large' />
        </Form.Item>

        <h4 className={styles.subtitle}>Chỗ ở hiện tại</h4>

        <div className={styles.row}>
          <Form.Item name={['address_code', 'province_code']} label='Tỉnh' className={styles.formItem}>
            <Select
              placeholder='Tỉnh'
              size='large'
              options={provinceOptions}
              showSearch
              filterOption={(input, option) => (option?.label as string)?.toLowerCase().includes(input.toLowerCase())}
              onChange={handleProvinceChange}
              suffixIcon={<span style={{ fontSize: '12px' }}>▼</span>}
            />
          </Form.Item>

          <Form.Item name={['address_code', 'district_code']} label='Quận/huyện' className={styles.formItem}>
            <Select
              placeholder='Quận/huyện'
              size='large'
              options={districtOptions}
              disabled={!selectedProvinceCode}
              showSearch
              filterOption={(input, option) => (option?.label as string)?.toLowerCase().includes(input.toLowerCase())}
              onChange={handleDistrictChange}
              suffixIcon={<span style={{ fontSize: '12px' }}>▼</span>}
            />
          </Form.Item>
        </div>

        <Form.Item name={['address_code', 'ward_code']} label='Phường/Xã'>
          <Select
            placeholder='Phường/Xã'
            size='large'
            options={wardOptions}
            disabled={!selectedDistrictCode}
            showSearch
            filterOption={(input, option) => (option?.label as string)?.toLowerCase().includes(input.toLowerCase())}
            suffixIcon={<span style={{ fontSize: '12px' }}>▼</span>}
          />
        </Form.Item>

        <Form.Item name={['address_code', 'street_info']}>
          <Input placeholder='Nhập địa chỉ của bạn' size='large' />
        </Form.Item>

        <Form.Item name='marital_status' label='Tình trạng hôn nhân'>
          <Select
            placeholder='Đã kết hôn'
            size='large'
            options={MARITAL_STATUS_OPTIONS}
            suffixIcon={<span style={{ fontSize: '12px' }}>▼</span>}
          />
        </Form.Item>

        <Form.Item name='emergency_contact_name' label='Tên người liên lạc khẩn cấp'>
          <Input placeholder='Nguyễn Văn B' size='large' />
        </Form.Item>

        <Form.Item
          name='emergency_contact_phone'
          label='Số điện thoại người liên lạc khẩn cấp'
          rules={[
            {
              pattern: /^[0-9]{10,11}$/,
              message: 'Số điện thoại không hợp lệ'
            }
          ]}
        >
          <Input placeholder='090 856789' size='large' />
        </Form.Item>
      </div>
    </div>
  );
}
