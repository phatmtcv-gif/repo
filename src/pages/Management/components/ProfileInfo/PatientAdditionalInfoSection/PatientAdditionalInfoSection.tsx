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
        <h3 className={styles.title}>Thông tin bổ sung</h3>

        <div className={styles.row}>
          <Form.Item name={['address_code', 'province_code']} label='Tỉnh/Thành phố' className={styles.formItem}>
            <Select
              placeholder='Chọn tỉnh/thành phố'
              size='large'
              options={provinceOptions}
              showSearch
              filterOption={(input, option) => (option?.label as string)?.toLowerCase().includes(input.toLowerCase())}
              onChange={handleProvinceChange}
            />
          </Form.Item>

          <Form.Item name={['address_code', 'district_code']} label='Quận/Huyện' className={styles.formItem}>
            <Select
              placeholder='Chọn quận/huyện'
              size='large'
              options={districtOptions}
              disabled={!selectedProvinceCode}
              showSearch
              filterOption={(input, option) => (option?.label as string)?.toLowerCase().includes(input.toLowerCase())}
              onChange={handleDistrictChange}
            />
          </Form.Item>
        </div>

        <div className={styles.row}>
          <Form.Item name={['address_code', 'ward_code']} label='Phường/Xã' className={styles.formItem}>
            <Select
              placeholder='Chọn phường/xã'
              size='large'
              options={wardOptions}
              disabled={!selectedDistrictCode}
              showSearch
              filterOption={(input, option) => (option?.label as string)?.toLowerCase().includes(input.toLowerCase())}
            />
          </Form.Item>

          <Form.Item name={['address_code', 'street_info']} label='Số nhà, tên đường' className={styles.formItem}>
            <Input placeholder='Nhập số nhà, tên đường' size='large' />
          </Form.Item>
        </div>

        <div className={styles.row}>
          <Form.Item name='occupation' label='Nghề nghiệp' className={styles.formItem}>
            <Input placeholder='Nhập nghề nghiệp' size='large' />
          </Form.Item>

          <Form.Item name='marital_status' label='Tình trạng hôn nhân' className={styles.formItem}>
            <Select placeholder='Chọn tình trạng hôn nhân' size='large' options={MARITAL_STATUS_OPTIONS} />
          </Form.Item>
        </div>

        <h4 className={styles.subtitle}>Thông tin người liên hệ khẩn cấp</h4>

        <div className={styles.row}>
          <Form.Item name='emergency_contact_name' label='Họ và tên' className={styles.formItem}>
            <Input placeholder='Nhập họ và tên người liên hệ' size='large' />
          </Form.Item>

          <Form.Item
            name='emergency_contact_phone'
            label='Số điện thoại'
            className={styles.formItem}
            rules={[
              {
                pattern: /^[0-9]{10,11}$/,
                message: 'Số điện thoại không hợp lệ'
              }
            ]}
          >
            <Input placeholder='Nhập số điện thoại' size='large' />
          </Form.Item>
        </div>
      </div>
    </div>
  );
}
