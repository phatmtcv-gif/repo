import { Button as AntButton, Form, Input, InputNumber, Select } from 'antd';
import { useEffect, useState } from 'react';

import PageTitle from '@/components/PageTitle/PageTitle';
import { Button } from '@/components/ui';
import { useGetPatientMedicalRecord, useUpdatePatientMedicalRecord } from '@/hooks/services/patient/usePatient';
import { messageError, messageSuccess } from '@/hooks/utils/message';
import type { PatientMedicalRecord, UpdatePatientMedicalRecordParams } from '@/types/user';

import styles from './PatientMedicalProfile.module.scss';

const { TextArea } = Input;

const YES_NO_OPTIONS = [
  { value: 'có', label: 'Có' },
  { value: 'không', label: 'Không' }
];

const BLOOD_TYPE_OPTIONS = [
  { value: 'A', label: 'A' },
  { value: 'B', label: 'B' },
  { value: 'AB', label: 'AB' },
  { value: 'O', label: 'O' }
];

export default function PatientMedicalProfile() {
  const [form] = Form.useForm<PatientMedicalRecord>();
  const [isFormDirty, setIsFormDirty] = useState(false);

  const { medicalRecord, isLoading: isLoadingRecord } = useGetPatientMedicalRecord();
  const { updateMedicalRecord, isLoading: isUpdating } = useUpdatePatientMedicalRecord();

  const isLoading = isLoadingRecord || isUpdating;

  useEffect(() => {
    if (medicalRecord) {
      form.setFieldsValue({
        ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong:
          medicalRecord.ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong || undefined,
        ban_co_hay_bi_dau_dau_khong: medicalRecord.ban_co_hay_bi_dau_dau_khong || undefined,
        ban_co_hay_mac_benh_tieu_hoa_khong: medicalRecord.ban_co_hay_mac_benh_tieu_hoa_khong || undefined,
        ban_co_mac_benh_ho_hap_khong: medicalRecord.ban_co_mac_benh_ho_hap_khong || undefined,
        can_nang: medicalRecord.can_nang,
        chieu_cao: medicalRecord.chieu_cao,
        huyet_ap_cao_nhat: medicalRecord.huyet_ap_cao_nhat,
        huyet_ap_thap_nhat: medicalRecord.huyet_ap_thap_nhat,
        nhom_mau: medicalRecord.nhom_mau,
        tieu_su_benh_an: medicalRecord.tieu_su_benh_an || []
      });
      setIsFormDirty(false);
    }
  }, [medicalRecord, form]);

  const handleValuesChange = () => {
    setIsFormDirty(true);
  };

  const handleSaveInfo = async () => {
    try {
      const values = await form.validateFields();

      const updateParams: UpdatePatientMedicalRecordParams = {
        ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong: values.ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong,
        ban_co_hay_bi_dau_dau_khong: values.ban_co_hay_bi_dau_dau_khong,
        ban_co_hay_mac_benh_tieu_hoa_khong: values.ban_co_hay_mac_benh_tieu_hoa_khong,
        ban_co_mac_benh_ho_hap_khong: values.ban_co_mac_benh_ho_hap_khong,
        can_nang: values.can_nang,
        chieu_cao: values.chieu_cao,
        huyet_ap_cao_nhat: values.huyet_ap_cao_nhat,
        huyet_ap_thap_nhat: values.huyet_ap_thap_nhat,
        nhom_mau: values.nhom_mau,
        tieu_su_benh_an: values.tieu_su_benh_an || []
      };

      await updateMedicalRecord(updateParams);
      messageSuccess('Cập nhật thành công', 'Hồ sơ y tế đã được cập nhật');
      setIsFormDirty(false);
    } catch (error) {
      console.error('Validation failed:', error);
      messageError('Cập nhật thất bại', 'Vui lòng kiểm tra lại thông tin đã nhập');
    }
  };

  return (
    <div className={styles.container}>
      <Form form={form} layout='vertical' onValuesChange={handleValuesChange}>
        <header className={styles.header}>
          <PageTitle title='Hồ sơ y tế' />
          <Button
            variant='filled'
            disabled={!isFormDirty || isLoading}
            size='large'
            onClick={handleSaveInfo}
            className={styles.btnSaveInfo}
            loading={isLoading}
          >
            Lưu thông tin
          </Button>
        </header>

        <div className={styles.content}>
          <main className={styles.main}>
            {/* Health Questions Section */}
            <div className={styles.section}>
              <div className={styles.formContainer}>
                <h3 className={styles.title}>Thông tin sức khỏe</h3>

                <Form.Item
                  name='ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong'
                  label='Bạn có dị ứng với thực phẩm hoặc thuốc không?'
                  className={styles.formItem}
                >
                  <Select options={YES_NO_OPTIONS} placeholder='Chọn có hoặc không' size='large' />
                </Form.Item>

                <Form.Item
                  name='ban_co_hay_bi_dau_dau_khong'
                  label='Bạn có hay bị đau đầu không?'
                  className={styles.formItem}
                >
                  <Select options={YES_NO_OPTIONS} placeholder='Chọn có hoặc không' size='large' />
                </Form.Item>

                <Form.Item
                  name='ban_co_hay_mac_benh_tieu_hoa_khong'
                  label='Bạn có hay mắc bệnh tiêu hóa không?'
                  className={styles.formItem}
                >
                  <Select options={YES_NO_OPTIONS} placeholder='Chọn có hoặc không' size='large' />
                </Form.Item>

                <Form.Item
                  name='ban_co_mac_benh_ho_hap_khong'
                  label='Bạn có mắc bệnh hô hấp không?'
                  className={styles.formItem}
                >
                  <Select options={YES_NO_OPTIONS} placeholder='Chọn có hoặc không' size='large' />
                </Form.Item>
              </div>
            </div>

            {/* Physical Information Section */}
            <div className={styles.section}>
              <div className={styles.formContainer}>
                <h3 className={styles.title}>Thông tin thể chất</h3>

                <div className={styles.row}>
                  <Form.Item name='can_nang' label='Cân nặng (kg)' className={styles.formItem}>
                    <InputNumber placeholder='Nhập cân nặng' size='large' min={0} max={300} style={{ width: '100%' }} />
                  </Form.Item>

                  <Form.Item name='chieu_cao' label='Chiều cao (m)' className={styles.formItem}>
                    <InputNumber
                      placeholder='Nhập chiều cao'
                      size='large'
                      min={0}
                      max={3}
                      step={0.01}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </div>

                <div className={styles.row}>
                  <Form.Item name='huyet_ap_cao_nhat' label='Huyết áp cao nhất (mmHg)' className={styles.formItem}>
                    <InputNumber
                      placeholder='Nhập huyết áp cao nhất'
                      size='large'
                      min={0}
                      max={300}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>

                  <Form.Item name='huyet_ap_thap_nhat' label='Huyết áp thấp nhất (mmHg)' className={styles.formItem}>
                    <InputNumber
                      placeholder='Nhập huyết áp thấp nhất'
                      size='large'
                      min={0}
                      max={200}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </div>

                <Form.Item name='nhom_mau' label='Nhóm máu' className={styles.formItem}>
                  <Select options={BLOOD_TYPE_OPTIONS} placeholder='Chọn nhóm máu' size='large' />
                </Form.Item>
              </div>
            </div>

            {/* Medical History Section */}
            <div className={styles.section}>
              <div className={styles.formContainer}>
                <h3 className={styles.title}>Tiền sử bệnh án</h3>

                <Form.List name='tieu_su_benh_an'>
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, ...restField }) => (
                        <div key={key} className={styles.medicalHistoryItem}>
                          <Form.Item
                            {...restField}
                            name={[name, 'ten_tieu_su_benh_an']}
                            label='Tên tiền sử bệnh án'
                            className={styles.formItem}
                          >
                            <Input placeholder='Nhập tên tiền sử bệnh án' size='large' />
                          </Form.Item>

                          <Form.Item
                            {...restField}
                            name={[name, 'ten_benh']}
                            label='Tên bệnh'
                            className={styles.formItem}
                          >
                            <Input placeholder='Nhập tên bệnh' size='large' />
                          </Form.Item>

                          <Form.Item
                            {...restField}
                            name={[name, 'ghi_chu']}
                            label='Ghi chú'
                            className={styles.formItem}
                          >
                            <TextArea placeholder='Nhập ghi chú' rows={3} />
                          </Form.Item>

                          <Form.Item
                            {...restField}
                            name={[name, 'tai_lieu']}
                            label='Tài liệu'
                            className={styles.formItem}
                          >
                            <Select
                              mode='tags'
                              placeholder='Nhập tài liệu (Enter để thêm)'
                              size='large'
                              tokenSeparators={[',']}
                            />
                          </Form.Item>

                          <AntButton type='link' danger onClick={() => remove(name)} className={styles.removeButton}>
                            Xóa
                          </AntButton>
                        </div>
                      ))}

                      <Form.Item>
                        <AntButton type='dashed' onClick={() => add()} block className={styles.addButton}>
                          + Thêm tiền sử bệnh án
                        </AntButton>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              </div>
            </div>
          </main>
        </div>
      </Form>
    </div>
  );
}
