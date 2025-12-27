import { Button, Form, Input, InputNumber, Select } from 'antd';
import type { FormInstance } from 'antd';
import { useEffect } from 'react';

import { useMeAtom } from '@/atoms';
import { useSpecialties } from '@/hooks';
import { ROLES } from '@/utils';

import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';

import styles from './CredentialsSection.module.scss';

interface CredentialsSectionProps {
  form: FormInstance;
}

export default function CredentialsSection({ form }: CredentialsSectionProps) {
  const { meInfo } = useMeAtom();
  const { specialties } = useSpecialties();

  useEffect(() => {
    if (meInfo && meInfo?.role === ROLES.DOCTOR) {
      // Load specialty data from meInfo, or empty array if none exists
      const specialtyData = meInfo?.specialty && meInfo?.specialty?.length > 0 ? meInfo?.specialty : [];

      form.setFieldsValue({
        specialty: specialtyData,
        hospital: meInfo?.hospital || '',
        address_hospital: meInfo?.address_hospital || ''
      });
    }
  }, [meInfo, form]);

  return (
    <div className={styles.section}>
      <div className={styles.formContainer}>
        <h3 className={styles.title}>Kinh nghiệm & Chuyên khoa</h3>

        <Form.List name='specialty'>
          {(fields, { add, remove }) => {
            // Get all selected specialty IDs to filter them out from options
            const getSelectedSpecialtyIds = () => {
              const formValues = form.getFieldValue('specialty') || [];
              return formValues?.map((item: { specialty_id?: number }) => item?.specialty_id)?.filter(Boolean);
            };

            return (
              <>
                {fields?.map(({ key, name, ...restField }) => {
                  const selectedIds = getSelectedSpecialtyIds();
                  const currentSpecialtyId = form.getFieldValue(['specialty', name, 'specialty_id']);

                  // Filter out already selected specialties, except current one
                  const availableSpecialties = specialties?.filter(
                    (specialty) => !selectedIds?.includes(specialty?.id) || specialty?.id === currentSpecialtyId
                  );

                  return (
                    <div key={key} className={styles.row} style={{ position: 'relative', paddingRight: 40 }}>
                      <Form.Item
                        {...restField}
                        name={[name, 'specialty_id']}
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
                          placeholder='Ngoại tổng quát'
                          options={availableSpecialties?.map((specialty) => ({
                            label: specialty?.name,
                            value: specialty?.id
                          }))}
                          filterOption={(input, option) =>
                            (option?.label as string)?.toLowerCase()?.includes(input?.toLowerCase())
                          }
                        />
                      </Form.Item>

                      <Form.Item
                        {...restField}
                        name={[name, 'years_of_exp']}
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

                      {fields?.length > 1 && (
                        <MinusCircleOutlined
                          className={styles.deleteIcon}
                          onClick={() => remove(name)}
                          style={{
                            position: 'absolute',
                            top: '50%',
                            right: 10,
                            transform: 'translateY(-50%)',
                            fontSize: 20,
                            color: '#ff4d4f',
                            cursor: 'pointer'
                          }}
                        />
                      )}
                    </div>
                  );
                })}
                <Form.Item>
                  <Button
                    type='dashed'
                    onClick={() => add()}
                    block
                    icon={<PlusOutlined />}
                    style={{ marginBottom: 16 }}
                  >
                    Thêm chuyên khoa
                  </Button>
                </Form.Item>
              </>
            );
          }}
        </Form.List>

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
