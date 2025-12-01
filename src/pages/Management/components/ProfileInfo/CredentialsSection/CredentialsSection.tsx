import { Form, Input, InputNumber, Select } from 'antd';
import type { FormInstance } from 'antd';
import { useEffect } from 'react';

import { useMeAtom } from '@/atoms';
import { useSpecialties } from '@/hooks';
import { ROLES } from '@/utils';

import styles from './CredentialsSection.module.scss';

interface CredentialsSectionProps {
  form: FormInstance;
}

export default function CredentialsSection({ form }: CredentialsSectionProps) {
  const { meInfo } = useMeAtom();
  const { specialties } = useSpecialties();

  useEffect(() => {
    if (meInfo && meInfo.role === ROLES.DOCTOR) {
      form.setFieldsValue({
        specialty_id: meInfo.specialty_id,
        yearsExperience: meInfo.years_of_exp,
        hospital: meInfo.hospital || '',
        address_hospital: meInfo.address_hospital || ''
      });
    }
  }, [meInfo, form, specialties]);

  return (
    <div className={styles.section}>
      <div className={styles.formContainer}>
        <h3 className={styles.title}>Kinh nghiệm & Chuyên khoa</h3>
        <div className={styles.row}>
          <Form.Item
            name='specialty_id'
            label={
              <span>
                Chuyên khoa <span style={{ color: 'red' }}>*</span>
              </span>
            }
            required={false}
            className={styles.formItem}
            rules={[{ required: true, message: 'Vui lòng chọn chuyên khoa' }]}
          >
            <Select
              showSearch
              suffixIcon={null}
              size='large'
              style={{ height: 54 }}
              placeholder='Ngoài tổng quát'
              options={specialties.map((specialty) => ({
                label: specialty.name,
                value: specialty.id
              }))}
              filterOption={(input, option) => (option?.label as string)?.toLowerCase().includes(input.toLowerCase())}
            />
          </Form.Item>

          <Form.Item
            name='yearsExperience'
            label={
              <span>
                Năm kinh nghiệm <span style={{ color: 'red' }}>*</span>
              </span>
            }
            required={false}
            className={styles.formItem}
            rules={[{ required: true, message: 'Vui lòng nhập năm kinh nghiệm' }]}
          >
            <InputNumber placeholder='10' size='large' min={0} style={{ width: '100%' }} />
          </Form.Item>
        </div>

        <Form.Item
          name='hospital'
          label={
            <span>
              Nơi công tác <span style={{ color: 'red' }}>*</span>
            </span>
          }
          required={false}
          rules={[{ required: true, message: 'Vui lòng nhập nơi công tác' }]}
        >
          <Input placeholder='VD: Bệnh Viện Đại Học Y Dược TP.HCM' size='large' />
        </Form.Item>

        <Form.Item
          name='address_hospital'
          label={
            <span>
              Địa chỉ công tác <span style={{ color: 'red' }}>*</span>
            </span>
          }
          required={false}
          rules={[{ required: true, message: 'Vui lòng nhập địa chỉ công tác' }]}
        >
          <Input placeholder='Nhập địa chỉ nơi bạn công tác' size='large' />
        </Form.Item>
      </div>
    </div>
  );
}
