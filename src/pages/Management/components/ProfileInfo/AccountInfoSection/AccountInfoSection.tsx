import dayjs from 'dayjs';

import { DatePicker, Form, Input } from 'antd';
import type { FormInstance } from 'antd';
import { useEffect } from 'react';

import { IconBirthdate } from '@/assets/Icons';
import { useMeAtom } from '@/atoms';
import { Radio } from '@/components/ui';
import { DoctorProfile } from '@/types/user';
import { DATE_FORMATS, ROLES } from '@/utils';

import PatientAdditionalInfoSection from '../PatientAdditionalInfoSection/PatientAdditionalInfoSection';
import styles from './AccountInfoSection.module.scss';

interface AccountInfoSectionProps {
  form: FormInstance;
}

export default function AccountInfoSection({ form }: AccountInfoSectionProps) {
  const { meInfo } = useMeAtom();

  useEffect(() => {
    if (meInfo) {
      form.setFieldsValue({
        avatar: meInfo?.avatar,
        full_name: meInfo.role === ROLES.PHARMACY ? meInfo.pharmacy_name : (meInfo as DoctorProfile).full_name || '',
        phone: meInfo.phone,
        email: meInfo.email,
        birthday: meInfo.birthday
          ? dayjs(meInfo.birthday, meInfo.role === ROLES.PATIENT ? DATE_FORMATS.DATE_ONLY : DATE_FORMATS.MONTH_DAY_YEAR)
          : undefined,
        address: meInfo.address,
        gender: meInfo.gender,
        pharmacy_representative: meInfo.role === ROLES.PHARMACY ? meInfo.pharmacy_representative : undefined
      });
    }
  }, [meInfo, form]);

  return (
    <div className={styles.section}>
      <div className={styles.formContainer}>
        <h3 className={styles.title}>
          {meInfo?.role === ROLES.PHARMACY ? 'Thông tin nhà thuốc' : 'Thông tin cá nhân'}
        </h3>
        <div className={styles.row}>
          <Form.Item
            name='full_name'
            label={
              <span>
                {meInfo?.role === ROLES.PHARMACY ? 'Tên nhà thuốc' : 'Họ và tên'}{' '}
                <span style={{ color: 'red' }}>*</span>
              </span>
            }
            required={false}
            className={styles.formItem}
            rules={
              meInfo?.role === ROLES.PHARMACY
                ? [{ required: true, message: 'Vui lòng nhập tên nhà thuốc' }]
                : [{ required: true, message: 'Vui lòng nhập họ và tên' }]
            }
          >
            <Input placeholder='Nguyễn Thị Cẩm Tú' size='large' />
          </Form.Item>

          <Form.Item
            name='phone'
            label={
              <span>
                Số điện thoại <span style={{ color: 'red' }}>*</span>
              </span>
            }
            required={false}
            className={styles.formItem}
            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
          >
            <Input placeholder='0389077288' size='large' readOnly />
          </Form.Item>
        </div>

        <div className={styles.row}>
          {meInfo?.role !== ROLES.PHARMACY && (
            <Form.Item name='birthday' label='Năm sinh' className={styles.formItem}>
              <DatePicker
                format={DATE_FORMATS.DATE_ONLY || DATE_FORMATS.MONTH_DAY_YEAR}
                placeholder='Nhập ngày sinh của bạn'
                size='large'
                suffixIcon={<IconBirthdate />}
                style={{ width: '100%' }}
              />
            </Form.Item>
          )}

          {meInfo?.role === ROLES.PHARMACY && (
            <Form.Item
              name='pharmacy_representative'
              label={
                <span>
                  Người đại diện <span style={{ color: 'red' }}>*</span>
                </span>
              }
              required={false}
              className={styles.formItem}
              rules={[{ required: true, message: 'Vui lòng nhập người đại diện' }]}
            >
              <Input placeholder='Nhập người đại diện của bạn' size='large' />
            </Form.Item>
          )}

          <Form.Item
            name='email'
            label='Email'
            className={styles.formItem}
            rules={[{ type: 'email', message: 'Email không hợp lệ' }]}
          >
            <Input placeholder='Nhập email của bạn' size='large' />
          </Form.Item>
        </div>

        {meInfo?.role !== ROLES.PATIENT && (
          <Form.Item name='address' label='Địa chỉ' rules={[{ required: false }]}>
            <Input placeholder='Nhập địa chỉ của bạn' size='large' />
          </Form.Item>
        )}

        {meInfo?.role !== ROLES.PHARMACY && (
          <Form.Item name='gender' label='Giới tính' className={styles.genderGroup}>
            <Radio.Group>
              <Radio value='male'>Nam</Radio>
              <Radio value='female'>Nữ</Radio>
            </Radio.Group>
          </Form.Item>
        )}
        {meInfo?.role === ROLES.PATIENT && <PatientAdditionalInfoSection form={form} />}
      </div>
    </div>
  );
}
