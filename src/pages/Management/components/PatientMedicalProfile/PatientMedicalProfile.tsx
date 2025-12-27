import { Checkbox, Form, Input, InputNumber, Select, Upload, UploadFile } from 'antd';
import { useCallback, useEffect, useState } from 'react';

import { useMeAtom } from '@/atoms';
import PageTitle from '@/components/PageTitle/PageTitle';
import { Button } from '@/components/ui';
import {
  useGetPatientMedicalRecord,
  useUpdatePatientMedicalRecord,
  useUpdatePatientProfile
} from '@/hooks/services/patient/usePatient';
import { messageError, messageSuccess } from '@/hooks/utils/message';
import { useParallelFileUpload } from '@/hooks/utils/useParallelFileUpload';
import { CONDITION_FREQUENCY } from '@/pages/Home/component/RegisterModal/PatientOnboardingModal/constants';
import type { VietnameseDiseaseRecord, VietnamesePatientData } from '@/types/external-patient';
import type { UploadFileWithId } from '@/types/upload';
import type { PatientProfile, UpdatePatientProfileParams } from '@/types/user';

import { DeleteOutlined, FileTextOutlined, PlusOutlined } from '@ant-design/icons';

import ProfileSidebar from '../ProfileInfo/ProfileSidebar/ProfileSidebar';
import styles from './PatientMedicalProfile.module.scss';

const BLOOD_TYPE_OPTIONS = [
  { value: 'A', label: 'A' },
  { value: 'B', label: 'B' },
  { value: 'AB', label: 'AB' },
  { value: 'O', label: 'O' }
];

const COMMON_CONDITIONS = [
  { id: 'circulatory', label: 'Tiểu sử bệnh tim mạch' },
  { id: 'respiratory', label: 'Tiểu sử bệnh hô hấp' },
  { id: 'digestive', label: 'Tiểu sử bệnh đau dạ dày' },
  { id: 'drug_contraindication', label: 'Chống chỉ định loại thuốc' },
  { id: 'heart_surgery', label: 'Phẫu thuật tim' }
];

interface DiseaseRecordState {
  id: string;
  recordTitle: string;
  disease: string;
  notes: string;
  fileList: UploadFile[];
  uploadedUrls: string[];
}

export default function PatientMedicalProfile() {
  const [form] = Form.useForm<VietnamesePatientData & { confirmation?: boolean; avatar?: string }>();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [diseaseRecords, setDiseaseRecords] = useState<DiseaseRecordState[]>([]);
  const [selectedDisease, setSelectedDisease] = useState<string | null>(null);
  const [avatarChanged, setAvatarChanged] = useState(false);
  const { meInfo } = useMeAtom();

  const { medicalRecord, isLoading: isLoadingRecord } = useGetPatientMedicalRecord();
  const { updateMedicalRecord, isLoading: isUpdating } = useUpdatePatientMedicalRecord();
  const { updateProfile: updatePatientProfile, isLoading: isUpdatingProfile } = useUpdatePatientProfile();

  const isLoading = isLoadingRecord || isUpdating || isUpdatingProfile;

  const { uploadFiles } = useParallelFileUpload({
    onComplete: (results) => {
      const errorCount = results.filter((r) => r.status === 'error').length;
      if (errorCount > 0) {
        messageError('Lỗi tải lên', `${errorCount} file(s) failed to upload`);
      }
    },
    onError: (error: string) => {
      messageError('Lỗi tải lên', error);
    }
  });

  // Initialize form values
  useEffect(() => {
    if (medicalRecord) {
      const medicalHistory = medicalRecord.tieu_su_benh_an || [];
      const initialRecords: DiseaseRecordState[] = medicalHistory.map((record, index) => ({
        id: `record-${index}`,
        recordTitle: record.ten_tieu_su_benh_an || '',
        disease: record.ten_benh || '',
        notes: record.ghi_chu || '',
        fileList: [],
        uploadedUrls: record.tai_lieu || []
      }));

      setDiseaseRecords(initialRecords);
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
        confirmation: false
      });
      setIsFormDirty(false);
    }
  }, [medicalRecord, form]);

  // Sync disease records to form
  useEffect(() => {
    const tieuSuBenhAn: VietnameseDiseaseRecord[] = diseaseRecords.map((record) => {
      // Only use uploadedUrls - files that are done should have been moved to uploadedUrls
      return {
        ten_tieu_su_benh_an: record.recordTitle,
        ten_benh: record.disease,
        ghi_chu: record.notes,
        tai_lieu: record.uploadedUrls
      };
    });
    form.setFieldsValue({ tieu_su_benh_an: tieuSuBenhAn });
    setIsFormDirty(true);
  }, [diseaseRecords, form]);

  const handleValuesChange = () => {
    setIsFormDirty(true);
  };

  const handleDiseaseSelect = useCallback((diseaseId: string) => {
    const disease = COMMON_CONDITIONS.find((c) => c.id === diseaseId);
    if (!disease) return;

    const newRecord: DiseaseRecordState = {
      id: `disease-${Date.now()}`,
      recordTitle: disease.label,
      disease: disease.label,
      notes: '',
      fileList: [],
      uploadedUrls: []
    };

    setDiseaseRecords((prev) => [...prev, newRecord]);
    setSelectedDisease(null);
  }, []);

  const handleDeleteRecord = useCallback((recordId: string) => {
    setDiseaseRecords((records) => records.filter((r) => r.id !== recordId));
  }, []);

  const handleNotesChange = useCallback((recordId: string, notes: string) => {
    setDiseaseRecords((records) => records.map((r) => (r.id === recordId ? { ...r, notes } : r)));
  }, []);

  const handleFileUpload = useCallback(
    async (recordId: string, fileList: UploadFile[]) => {
      const filesToUpload: UploadFileWithId[] = fileList
        .filter((file) => file.originFileObj && !file.url && file.status !== 'done')
        .map((file) => ({
          id: `${recordId}-${file.uid}`,
          file: file.originFileObj as File,
          category: 'others' as const
        }));

      if (filesToUpload.length > 0) {
        try {
          const uploadResults = await uploadFiles(filesToUpload);

          setDiseaseRecords((records) =>
            records.map((r) => {
              if (r.id === recordId) {
                // Get new uploaded URLs from results
                const newUploadedUrls = uploadResults
                  .filter((result) => result.status === 'completed' && result.uploadedUrl)
                  .map((result) => result.uploadedUrl!);

                // Add new URLs to uploadedUrls (avoid duplicates)
                const existingUrls = new Set(r.uploadedUrls);
                const uniqueNewUrls = newUploadedUrls.filter((url) => !existingUrls.has(url));

                // Remove successfully uploaded files from fileList (keep only uploading or error files)
                const updatedFileList = r.fileList
                  .filter((file) => {
                    const uploadResult = uploadResults.find((result) => result.fileId === `${recordId}-${file.uid}`);
                    // Keep file if: no result found, or upload failed (error), or still uploading
                    if (!uploadResult) return true;
                    if (uploadResult.status === 'error') {
                      // Mark as error
                      return true;
                    }
                    // Remove if upload completed (moved to uploadedUrls)
                    return false;
                  })
                  .map((file) => {
                    const uploadResult = uploadResults.find((result) => result.fileId === `${recordId}-${file.uid}`);
                    if (uploadResult && uploadResult.status === 'error') {
                      return {
                        ...file,
                        status: 'error' as const
                      };
                    }
                    return file;
                  });

                return {
                  ...r,
                  fileList: updatedFileList,
                  uploadedUrls: [...r.uploadedUrls, ...uniqueNewUrls]
                };
              }
              return r;
            })
          );
        } catch (error) {
          console.error('Error uploading files:', error);
          // Update file status to error on failure
          setDiseaseRecords((records) =>
            records.map((r) => {
              if (r.id === recordId) {
                return {
                  ...r,
                  fileList: r.fileList.map((file) => {
                    // Mark files that were being uploaded as error
                    if (file.status === 'uploading' && file.originFileObj) {
                      return {
                        ...file,
                        status: 'error' as const
                      };
                    }
                    return file;
                  })
                };
              }
              return r;
            })
          );
        }
      }
    },
    [uploadFiles]
  );

  const handleSaveInfo = async () => {
    try {
      // Check if there are any files still uploading
      const hasUploadingFiles = diseaseRecords.some((record) =>
        record.fileList.some((file) => file.status === 'uploading')
      );

      if (hasUploadingFiles) {
        messageError('Vui lòng đợi', 'Đang tải lên file, vui lòng đợi hoàn tất');
        return;
      }

      // Ensure form has latest data from diseaseRecords before validation
      const tieuSuBenhAn: VietnameseDiseaseRecord[] = diseaseRecords.map((record) => {
        return {
          ten_tieu_su_benh_an: record.recordTitle,
          ten_benh: record.disease,
          ghi_chu: record.notes,
          tai_lieu: record.uploadedUrls
        };
      });

      form.setFieldsValue({ tieu_su_benh_an: tieuSuBenhAn });

      const values = await form.validateFields();

      // Normalize condition values to lowercase Vietnamese format
      const normalizeConditionValue = (value?: string): string | undefined => {
        if (!value) return undefined;
        const normalized = value.toLowerCase();
        // Map common variations to standard format
        if (normalized === 'có' || normalized === 'co' || normalized === 'yes') return 'có';
        if (normalized === 'không' || normalized === 'khong' || normalized === 'no') return 'không';
        if (normalized === 'rất hiếm' || normalized === 'rat hiem' || normalized === 'very rare') return 'Rất hiếm';
        return value;
      };

      // Prepare data in Vietnamese format for API
      const updateParams: VietnamesePatientData = {
        ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong: normalizeConditionValue(
          values.ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong
        ),
        ban_co_hay_bi_dau_dau_khong: normalizeConditionValue(values.ban_co_hay_bi_dau_dau_khong),
        ban_co_hay_mac_benh_tieu_hoa_khong: normalizeConditionValue(values.ban_co_hay_mac_benh_tieu_hoa_khong),
        ban_co_mac_benh_ho_hap_khong: normalizeConditionValue(values.ban_co_mac_benh_ho_hap_khong),
        can_nang: values.can_nang,
        chieu_cao: values.chieu_cao,
        huyet_ap_cao_nhat: values.huyet_ap_cao_nhat,
        huyet_ap_thap_nhat: values.huyet_ap_thap_nhat,
        nhom_mau: values.nhom_mau,
        tieu_su_benh_an: tieuSuBenhAn
      };

      // Update medical record
      await updateMedicalRecord(updateParams);

      // Update avatar if it has changed
      if (avatarChanged && values.avatar) {
        const profileUpdateParams: UpdatePatientProfileParams = {
          avatar: values.avatar
        };
        await updatePatientProfile(profileUpdateParams);
      }

      messageSuccess('Cập nhật thành công', 'Hồ sơ y tế đã được cập nhật');
      setIsFormDirty(false);
      setAvatarChanged(false);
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
          <aside className={styles.sidebar}>
            <ProfileSidebar
              form={form}
              name={(meInfo as PatientProfile)?.full_name || ''}
              avatarInitial={meInfo?.avatar || 'https://cdn-icons-png.flaticon.com/512/1430/1430453.png'}
              onAvatarChange={() => {
                setIsFormDirty(true);
                setAvatarChanged(true);
              }}
            />
          </aside>

          <main className={styles.main}>
            <div className={styles.formSection}>
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>Tiểu sử bệnh án</h3>
              </div>

              <div className={styles.formContainer}>
                {/* Basic Health Metrics */}
                <div className={styles.metricsRow}>
                  <Form.Item name='can_nang' label='Cân nặng của bạn' className={styles.formItem}>
                    <InputNumber
                      placeholder='Nhập cân nặng'
                      size='large'
                      min={0}
                      max={300}
                      addonAfter='Kg'
                      style={{ width: '100%' }}
                    />
                  </Form.Item>

                  <Form.Item name='chieu_cao' label='Chiều cao của bạn' className={styles.formItem}>
                    <InputNumber
                      placeholder='Nhập chiều cao'
                      size='large'
                      min={0}
                      max={300}
                      addonAfter='cm'
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                  <Form.Item name='nhom_mau' label='Nhóm máu' className={styles.formItem}>
                    <Select options={BLOOD_TYPE_OPTIONS} placeholder='Chọn nhóm máu' size='large' />
                  </Form.Item>
                </div>

                <div className={styles.conditionQuestions}>
                  <Form.Item name='huyet_ap_thap_nhat' label='Huyết áp thấp nhất?' className={styles.formItem}>
                    <Input placeholder='Nhập huyết áp thấp nhất' size='large' />
                  </Form.Item>

                  <Form.Item name='huyet_ap_cao_nhat' label='Huyết áp cao nhất?' className={styles.formItem}>
                    <Input placeholder='Nhập huyết áp cao nhất' size='large' />
                  </Form.Item>
                  <Form.Item
                    name='ban_co_mac_benh_ho_hap_khong'
                    label='Bạn có mắc bệnh hô hấp không?'
                    className={styles.formItem}
                  >
                    <Select options={CONDITION_FREQUENCY} placeholder='Chọn' size='large' />
                  </Form.Item>

                  <Form.Item
                    name='ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong'
                    label='Bạn có dị ứng với thực phẩm/ thuốc không?'
                    className={styles.formItem}
                  >
                    <Select options={CONDITION_FREQUENCY} placeholder='Chọn' size='large' />
                  </Form.Item>

                  <Form.Item
                    name='ban_co_hay_mac_benh_tieu_hoa_khong'
                    label='Bạn có mắc bệnh tiêu hoá không?'
                    className={styles.formItem}
                  >
                    <Select options={CONDITION_FREQUENCY} placeholder='Chọn' size='large' />
                  </Form.Item>

                  <Form.Item
                    name='ban_co_hay_bi_dau_dau_khong'
                    label='Bạn có bị đau đầu không?'
                    className={styles.formItem}
                  >
                    <Select options={CONDITION_FREQUENCY} placeholder='Chọn' size='large' />
                  </Form.Item>
                </div>

                {/* Medical History Section */}
                <div className={styles.medicalHistorySection}>
                  <Form.Item
                    label='Tiểu sử bệnh án (nếu có)'
                    className={styles.dropdownFormItem}
                    style={{ marginBottom: '24px' }}
                  >
                    <Select
                      value={selectedDisease}
                      onChange={handleDiseaseSelect}
                      placeholder='Tiểu sử bệnh tim mạch'
                      options={COMMON_CONDITIONS.map((c) => ({
                        value: c.id,
                        label: c.label
                      }))}
                      showSearch
                      size='large'
                      filterOption={(input, option) =>
                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                      }
                    />
                  </Form.Item>

                  {/* Disease Records */}
                  {diseaseRecords.map((record) => (
                    <div key={record.id} className={styles.medicalHistoryTable}>
                      <div className={styles.tableRow}>
                        <div className={styles.tableLabel}>Bệnh</div>
                        <div className={styles.tableValue}>{record.disease}</div>
                      </div>
                      <div className={styles.tableRow}>
                        <div className={styles.tableLabel}>Ghi chú</div>
                        <div className={styles.tableValue}>
                          <Input
                            value={record.notes}
                            onChange={(e) => handleNotesChange(record.id, e.target.value)}
                            placeholder='Nhập ghi chú'
                            size='large'
                            className={styles.notesInput}
                            bordered={false}
                          />
                        </div>
                      </div>
                      <div className={styles.tableRow}>
                        <div className={styles.tableLabel}>Tài liệu</div>
                        <div className={styles.tableValue}>
                          <div className={styles.documentSection}>
                            {/* Show uploaded URLs (files that are done) */}
                            {record.uploadedUrls.length > 0 && (
                              <div className={styles.fileList}>
                                {record.uploadedUrls.map((url, index) => {
                                  const fileName = url.split('/').pop() || `document-${index}.pdf`;
                                  return (
                                    <div key={`url-${index}`} className={styles.fileItem}>
                                      <FileTextOutlined className={styles.fileIcon} />
                                      <span className={styles.fileName}>{fileName}</span>
                                      <DeleteOutlined
                                        className={styles.fileDelete}
                                        onClick={() => {
                                          const newUrls = record.uploadedUrls.filter((_, i) => i !== index);
                                          setDiseaseRecords((records) =>
                                            records.map((r) =>
                                              r.id === record.id ? { ...r, uploadedUrls: newUrls } : r
                                            )
                                          );
                                        }}
                                      />
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                            {/* Show files from fileList (only uploading or error files) */}
                            {record.fileList.length > 0 && (
                              <div className={styles.fileList}>
                                {record.fileList.map((file) => {
                                  const fileName = file.name || 'file';
                                  const isUploading = file.status === 'uploading';
                                  const isError = file.status === 'error';

                                  return (
                                    <div key={file.uid} className={styles.fileItem}>
                                      <FileTextOutlined
                                        className={styles.fileIcon}
                                        style={{ color: isError ? '#ef4444' : isUploading ? '#f59e0b' : '#10b981' }}
                                      />
                                      <span className={styles.fileName}>
                                        {fileName}
                                        {isUploading && ' (Đang tải lên...)'}
                                        {isError && ' (Lỗi)'}
                                      </span>
                                      {isError && (
                                        <DeleteOutlined
                                          className={styles.fileDelete}
                                          onClick={() => {
                                            // Remove error file from fileList
                                            const newFileList = record.fileList.filter((f) => f.uid !== file.uid);
                                            setDiseaseRecords((records) =>
                                              records.map((r) =>
                                                r.id === record.id ? { ...r, fileList: newFileList } : r
                                              )
                                            );
                                          }}
                                        />
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                            {/* Show upload button if no files are uploading/error and no uploaded files */}
                            {record.fileList.filter((f) => f.status === 'uploading' || f.status === 'error').length ===
                              0 &&
                              record.uploadedUrls.length === 0 && (
                                <Upload
                                  beforeUpload={(file) => {
                                    const uploadFile: UploadFile = {
                                      uid: `${Date.now()}-${Math.random()}`,
                                      name: file.name,
                                      status: 'uploading',
                                      originFileObj: file
                                    };

                                    setDiseaseRecords((records) =>
                                      records.map((r) => (r.id === record.id ? { ...r, fileList: [uploadFile] } : r))
                                    );

                                    handleFileUpload(record.id, [uploadFile]);
                                    return false;
                                  }}
                                  showUploadList={false}
                                  accept='.pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.webp'
                                >
                                  <button type='button' className={styles.uploadButton}>
                                    <PlusOutlined /> Tải tài liệu
                                  </button>
                                </Upload>
                              )}
                          </div>
                        </div>
                      </div>
                      {/* Delete button row */}
                      <div className={styles.deleteRecordRow}>
                        <DeleteOutlined
                          className={styles.deleteRecordButton}
                          onClick={() => handleDeleteRecord(record.id)}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Confirmation Checkbox */}
                <Form.Item name='confirmation' valuePropName='checked' className={styles.confirmationItem}>
                  <Checkbox>
                    Tôi cam kết mọi giấy tờ và thông tin tải lên là chính xác, hợp pháp và tôi chịu trách nhiệm trước
                    pháp luật
                  </Checkbox>
                </Form.Item>

                {/* Submit Button */}
                <Form.Item className={styles.submitButtonItem}>
                  <Button variant='filled' size='large' onClick={handleSaveInfo} loading={isLoading} block>
                    Cung cấp thông tin
                  </Button>
                </Form.Item>
              </div>
            </div>
          </main>
        </div>
      </Form>
    </div>
  );
}
