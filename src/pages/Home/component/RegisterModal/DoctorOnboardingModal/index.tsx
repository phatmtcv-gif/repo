import { Checkbox, Form, Input, Modal, Select, Typography, Upload, UploadFile } from 'antd';
import React, { useCallback, useRef, useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import { Button } from '@/components/ui';
import { useUpdateDoctorProfile } from '@/hooks/services/doctor/useDoctor';
import { useSpecialties } from '@/hooks/services/specialty/useSpecialty';
import { messageError } from '@/hooks/utils/message';
import { useParallelFileUpload } from '@/hooks/utils/useParallelFileUpload';
import { UploadFileWithId } from '@/types/upload';
import { MODAL_TYPES } from '@/utils/constants';

import { CloudUploadOutlined, DeleteOutlined, FileTextOutlined, PlusOutlined } from '@ant-design/icons';

import styles from './DoctorOnboardingModal.module.scss';

const { Title } = Typography;

interface SpecialtySection {
  id: string;
  specialtyId: number | null;
  specialtyName: string;
  experienceYears: string;
  certificateFiles: UploadFile[];
  certificateUrls: string[];
  documentFiles: UploadFile[];
  documentUrls: string[];
}

export function DoctorOnboardingModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.DOCTOR_ONBOARDING_MODAL;

  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState<string>('specialty-1');

  // Specialty sections with individual upload state
  const [specialtySections, setSpecialtySections] = useState<SpecialtySection[]>([
    {
      id: 'specialty-1',
      specialtyId: null,
      specialtyName: '',
      experienceYears: '',
      certificateFiles: [],
      certificateUrls: [],
      documentFiles: [],
      documentUrls: []
    }
  ]);

  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);

  // Debounce refs for upload handlers
  const certificateUploadTimeoutRef = useRef<{ [key: string]: NodeJS.Timeout }>({});
  const documentUploadTimeoutRef = useRef<{ [key: string]: NodeJS.Timeout }>({});

  const { specialties, isLoading } = useSpecialties();
  const { updateProfile, isLoading: isUpdating } = useUpdateDoctorProfile();
  const { uploadFiles, isUploading } = useParallelFileUpload({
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

  // Reset all fields and state
  const resetForm = useCallback(() => {
    // Clear all pending upload timeouts
    Object.values(certificateUploadTimeoutRef.current).forEach((timeout) => clearTimeout(timeout));
    Object.values(documentUploadTimeoutRef.current).forEach((timeout) => clearTimeout(timeout));
    certificateUploadTimeoutRef.current = {};
    documentUploadTimeoutRef.current = {};

    // Reset specialty sections to initial state with empty upload arrays
    setSpecialtySections([
      {
        id: 'specialty-1',
        specialtyId: null,
        specialtyName: '',
        experienceYears: '',
        certificateFiles: [],
        certificateUrls: [],
        documentFiles: [],
        documentUrls: []
      }
    ]);
    setActiveTab('specialty-1');

    // Reset checkbox
    setIsCheckboxChecked(false);

    // Reset form
    form.resetFields();
  }, [form]);

  // Add new specialty section
  const handleAddSpecialty = useCallback(() => {
    const newId = `specialty-${specialtySections.length + 1}`;
    setSpecialtySections((prev) => [
      ...prev,
      {
        id: newId,
        specialtyId: null,
        specialtyName: '',
        experienceYears: '',
        certificateFiles: [],
        certificateUrls: [],
        documentFiles: [],
        documentUrls: []
      }
    ]);
    setActiveTab(newId);
  }, [specialtySections.length]);

  // Update specialty section
  const updateSpecialty = useCallback(
    (id: string, field: keyof SpecialtySection, value: number | string | null) => {
      setSpecialtySections((prev) =>
        prev?.map((section) => {
          if (section?.id === id) {
            if (field === 'specialtyId') {
              const specialty = specialties?.find((s) => s?.id === value);
              return { ...section, specialtyId: value as number, specialtyName: specialty?.name || '' };
            }
            return { ...section, [field]: value };
          }
          return section;
        })
      );
    },
    [specialties]
  );

  // Handle certificate file upload for a specific specialty section (with debounce)
  const handleCertificateUpload = useCallback(
    async (sectionId: string, fileList: UploadFile[]) => {
      // Clear previous debounce timeout for this section
      if (certificateUploadTimeoutRef.current[sectionId]) {
        clearTimeout(certificateUploadTimeoutRef.current[sectionId]);
      }

      // Update the section's certificate files immediately for UI feedback
      setSpecialtySections((prev) =>
        prev.map((section) => (section.id === sectionId ? { ...section, certificateFiles: fileList } : section))
      );

      // Debounce the actual upload by 300ms
      certificateUploadTimeoutRef.current[sectionId] = setTimeout(async () => {
        const filesToUpload: UploadFileWithId[] = fileList
          .filter((file) => file.originFileObj && !file.url && file.status !== 'done')
          .map((file) => ({
            id: `cert-${file.uid}`,
            file: file.originFileObj as File,
            category: 'others' as const
          }));

        if (filesToUpload.length > 0) {
          try {
            const uploadResults = await uploadFiles(filesToUpload);

            const updatedFileList = fileList.map((file) => {
              const uploadResult = uploadResults.find((result) => result.fileId === `cert-${file.uid}`);
              if (uploadResult && uploadResult.status === 'completed' && uploadResult.uploadedUrl) {
                return {
                  ...file,
                  status: 'done' as const,
                  url: uploadResult.uploadedUrl
                };
              }
              return file;
            });

            const newUrls = uploadResults
              .filter((result) => result.status === 'completed' && result.uploadedUrl)
              .map((result) => result.uploadedUrl!);

            // Update the section with completed uploads
            setSpecialtySections((prev) => {
              const updated = prev.map((section) => {
                if (section.id === sectionId) {
                  const updatedSection = {
                    ...section,
                    certificateFiles: updatedFileList,
                    certificateUrls: [...section.certificateUrls, ...newUrls]
                  };
                  return updatedSection;
                }
                return section;
              });
              return updated;
            });
          } catch (error) {
            console.error('Error uploading certificates:', error);
          }
        }
      }, 300); // 300ms debounce
    },
    [uploadFiles]
  );

  // Handle document file upload for a specific specialty section (with debounce)
  const handleDocumentUpload = useCallback(
    async (sectionId: string, fileList: UploadFile[]) => {
      // Clear previous debounce timeout for this section
      if (documentUploadTimeoutRef.current[sectionId]) {
        clearTimeout(documentUploadTimeoutRef.current[sectionId]);
      }

      // Update the section's document files immediately for UI feedback
      setSpecialtySections((prev) =>
        prev.map((section) => (section.id === sectionId ? { ...section, documentFiles: fileList } : section))
      );

      // Debounce the actual upload by 300ms
      documentUploadTimeoutRef.current[sectionId] = setTimeout(async () => {
        const filesToUpload: UploadFileWithId[] = fileList
          .filter((file) => file.originFileObj && !file.url && file.status !== 'done')
          .map((file) => ({
            id: `doc-${file.uid}`,
            file: file.originFileObj as File,
            category: 'others' as const
          }));

        if (filesToUpload.length > 0) {
          try {
            const uploadResults = await uploadFiles(filesToUpload);

            const updatedFileList = fileList.map((file) => {
              const uploadResult = uploadResults.find((result) => result.fileId === `doc-${file.uid}`);
              if (uploadResult && uploadResult.status === 'completed' && uploadResult.uploadedUrl) {
                return {
                  ...file,
                  status: 'done' as const,
                  url: uploadResult.uploadedUrl
                };
              }
              return file;
            });

            const newUrls = uploadResults
              .filter((result) => result.status === 'completed' && result.uploadedUrl)
              .map((result) => result.uploadedUrl!);

            // Update the section with completed uploads
            setSpecialtySections((prev) => {
              const updated = prev.map((section) => {
                if (section.id === sectionId) {
                  const updatedSection = {
                    ...section,
                    documentFiles: updatedFileList,
                    documentUrls: [...section.documentUrls, ...newUrls]
                  };
                  return updatedSection;
                }
                return section;
              });
              return updated;
            });
          } catch (error) {
            console.error('Error uploading documents:', error);
          }
        }
      }, 300); // 300ms debounce
    },
    [uploadFiles]
  );

  // Handle file removal for a specific specialty section
  const handleRemoveCertificate = useCallback((sectionId: string, file: UploadFile) => {
    setSpecialtySections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              certificateFiles: section.certificateFiles.filter((f) => f.uid !== file.uid),
              certificateUrls: file.url
                ? section.certificateUrls.filter((url) => url !== file.url)
                : section.certificateUrls
            }
          : section
      )
    );
  }, []);

  const handleRemoveDocument = useCallback((sectionId: string, file: UploadFile) => {
    setSpecialtySections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              documentFiles: section.documentFiles.filter((f) => f.uid !== file.uid),
              documentUrls: file.url ? section.documentUrls.filter((url) => url !== file.url) : section.documentUrls
            }
          : section
      )
    );
  }, []);

  // Handle form submission
  const handleSubmit = async () => {
    try {
      // Validate required fields
      const validSpecialties = specialtySections?.filter((s) => s?.specialtyId !== null);

      if (!validSpecialties || validSpecialties?.length === 0) {
        messageError('Lỗi', 'Vui lòng chọn ít nhất một chuyên khoa');
        return;
      }

      // Validate that EACH specialty has valid ID and required uploads
      for (const specialty of validSpecialties) {
        // Check specialty ID
        if (!specialty.specialtyId) {
          messageError('Lỗi', `Dữ liệu chuyên khoa không hợp lệ: ${specialty.specialtyName || 'chuyên khoa'}`);
          return;
        }

        // Check certificate uploads
        if (!specialty.certificateUrls || specialty.certificateUrls.length === 0) {
          messageError(
            'Lỗi',
            `Vui lòng tải lên chứng chỉ hành nghề cho ${specialty.specialtyName || 'chuyên khoa đã chọn'}`
          );
          return;
        }

        // Check document uploads
        if (!specialty.documentUrls || specialty.documentUrls.length === 0) {
          messageError(
            'Lỗi',
            `Vui lòng tải lên hồ sơ chuyên môn cho ${specialty.specialtyName || 'chuyên khoa đã chọn'}`
          );
          return;
        }
      }

      // Get the first specialty as primary (required by API)
      const primarySpecialty = validSpecialties[0];

      // Aggregate ALL certificate URLs from ALL specialties
      const allCertificateUrls = validSpecialties.flatMap((s) => s.certificateUrls);
      // Aggregate ALL document URLs from ALL specialties
      const allDocumentUrls = validSpecialties.flatMap((s) => s.documentUrls);

      const params = {
        specialty_id: primarySpecialty.specialtyId,
        years_of_exp: parseInt(primarySpecialty?.experienceYears) || 0,
        certificate: allCertificateUrls, // All certificates from all specialties
        other_certificate: allDocumentUrls, // All documents from all specialties
        education: [], // Empty array as it's required
        // Add all specialties information with their own files
        specialty: validSpecialties
          ?.map((section) => {
            if (!section?.specialtyId) return null;
            return {
              specialty_id: section.specialtyId,
              specialty_name: section?.specialtyName,
              years_of_exp: parseInt(section?.experienceYears) || 0,
              certificate: section.certificateUrls,
              other_certificate: section.documentUrls
            };
          })
          .filter(Boolean) as Array<{
          specialty_id: number;
          specialty_name: string;
          years_of_exp: number;
          certificate: string[];
          other_certificate: string[];
        }>
      };

      const response = await updateProfile(params);

      if (response?.data) {
        resetForm(); // Reset all fields and state
        closeModal();
        openModal(MODAL_TYPES.DOCTOR_ONBOARDING_SUCCESS_MODAL);
      } else {
        messageError('Lỗi', response?.message || 'Không thể cập nhật hồ sơ');
      }
    } catch (error) {
      console.error('Error updating doctor profile:', error);
      messageError('Lỗi', 'Đã xảy ra lỗi khi cập nhật hồ sơ');
    }
  };

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={closeModal}
      footer={null}
      centered
      width={500}
      destroyOnClose
      maskClosable={false}
      closeIcon={<span className={styles.closeIcon}>✕</span>}
    >
      <div className={styles.header}>
        <AppLogo width={40} height={40} />
        <div className={styles.title}>{formatMessage({ id: 'doctor_onboarding_title' })}</div>
      </div>
      <div className={styles.headerDivider} />

      {/* Add Specialty Button */}
      <button type='button' onClick={handleAddSpecialty} className={styles.addButton}>
        <PlusOutlined /> {formatMessage({ id: 'doctor_add_specialty_button' })}
      </button>

      {/* Horizontal Scrollable Tabs */}
      <div className={styles.tabContainer}>
        {specialtySections?.map((section, index) => (
          <button
            key={section?.id}
            type='button'
            onClick={() => setActiveTab(section?.id)}
            className={`${styles.tabButton} ${activeTab === section?.id ? styles.active : ''}`}
          >
            {formatMessage({ id: 'doctor_specialty_tab' })} {index + 1}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        <Form form={form} layout='vertical'>
          {/* Active Tab Content */}
          {specialtySections?.map((section) => {
            // Get all selected specialty IDs except current section
            const selectedSpecialtyIds = specialtySections
              ?.filter((s) => s?.id !== section?.id)
              ?.map((s) => s?.specialtyId)
              ?.filter(Boolean);

            // Filter out already selected specialties
            const availableSpecialties = specialties?.filter(
              (specialty) => !selectedSpecialtyIds?.includes(specialty?.id)
            );

            return (
              <div
                key={section?.id}
                style={{ display: activeTab === section?.id ? 'block' : 'none' }}
                className={styles.tabContent}
              >
                <Form.Item label={formatMessage({ id: 'doctor_specialty_tab' })}>
                  <Select
                    size='large'
                    placeholder={formatMessage({ id: 'specialty_placeholder' })}
                    options={availableSpecialties?.map((s) => ({ label: s?.name, value: s?.id }))}
                    value={section?.specialtyId}
                    onChange={(value) => updateSpecialty(section?.id, 'specialtyId', value)}
                    loading={isLoading}
                  />
                </Form.Item>

                <Form.Item label={formatMessage({ id: 'doctor_experience_years_label' })}>
                  <Input
                    size='large'
                    type='number'
                    suffix='năm'
                    placeholder='5'
                    value={section?.experienceYears}
                    onChange={(e) => updateSpecialty(section?.id, 'experienceYears', e.target.value)}
                  />
                </Form.Item>

                {/* Upload Section for this specific specialty */}
                <div className={styles.uploadSection}>
                  <Title level={5} className={styles.uploadSectionTitle}>
                    {formatMessage({ id: 'doctor_documents_section_label' })}
                  </Title>

                  <div className={styles.uploadGrid}>
                    {/* Certificate Upload */}
                    <div className={styles.uploadArea}>
                      <label className={styles.uploadLabel}>
                        {formatMessage({ id: 'doctor_certificate_label' })} <span className={styles.required}>*</span>
                      </label>
                      {section.certificateFiles.length === 0 && (
                        <Upload
                          beforeUpload={(file, fileList) => {
                            const uploadFiles: UploadFile[] = fileList.map((f) => ({
                              uid: `${Date.now()}-${Math.random()}`,
                              name: f.name,
                              status: 'uploading',
                              originFileObj: f
                            }));
                            handleCertificateUpload(section.id, uploadFiles);
                            return false;
                          }}
                          showUploadList={false}
                          accept='.pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.webp'
                          multiple
                        >
                          <button type='button' className={styles.uploadBox}>
                            <CloudUploadOutlined className={styles.uploadIcon} />
                            <span>{formatMessage({ id: 'doctor_upload_file_button' })}</span>
                          </button>
                        </Upload>
                      )}

                      {section.certificateFiles.length > 0 && (
                        <div className={styles.fileList}>
                          {section.certificateFiles.map((file) => (
                            <div key={file.uid} className={styles.fileItem}>
                              <FileTextOutlined className={styles.fileIcon} />
                              <span className={styles.fileName}>{file.name}</span>
                              <DeleteOutlined
                                className={styles.fileDelete}
                                onClick={() => handleRemoveCertificate(section.id, file)}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Document Upload */}
                    <div className={styles.uploadArea}>
                      <label className={styles.uploadLabel}>
                        {formatMessage({ id: 'doctor_other_documents_label' })}{' '}
                        <span className={styles.required}>*</span>
                      </label>
                      {section.documentFiles.length === 0 && (
                        <Upload
                          beforeUpload={(file, fileList) => {
                            const uploadFiles: UploadFile[] = fileList.map((f) => ({
                              uid: `${Date.now()}-${Math.random()}`,
                              name: f.name,
                              status: 'uploading',
                              originFileObj: f
                            }));
                            handleDocumentUpload(section.id, uploadFiles);
                            return false;
                          }}
                          showUploadList={false}
                          accept='.pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.webp'
                          multiple
                        >
                          <button type='button' className={styles.uploadBox}>
                            <CloudUploadOutlined className={styles.uploadIcon} />
                            <span>{formatMessage({ id: 'doctor_upload_file_button' })}</span>
                          </button>
                        </Upload>
                      )}
                      {section.documentFiles.length > 0 && (
                        <div className={styles.fileList}>
                          {section.documentFiles.map((file) => (
                            <div key={file.uid} className={styles.fileItem}>
                              <FileTextOutlined className={styles.fileIcon} />
                              <span className={styles.fileName}>{file.name}</span>
                              <DeleteOutlined
                                className={styles.fileDelete}
                                onClick={() => handleRemoveDocument(section.id, file)}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Loading indicator */}
          {isUploading && (
            <div className={styles.loadingContainer}>
              <span>Đang tải lên...</span>
            </div>
          )}
        </Form>
      </div>

      {/* Checkbox and Submit - Outside gray background */}
      <Form form={form}>
        <Form.Item className={styles.checkboxItem}>
          <Checkbox checked={isCheckboxChecked} onChange={(e) => setIsCheckboxChecked(e.target.checked)}>
            {formatMessage({ id: 'legal_commitment_text' })}
          </Checkbox>
        </Form.Item>

        <div className={styles.actions}>
          <Button
            variant='filled'
            buttonSize='large'
            block
            disabled={!isCheckboxChecked || isUploading || isUpdating}
            onClick={handleSubmit}
          >
            <span className={styles.buttonText}>
              {isUpdating ? 'Đang cập nhật...' : formatMessage({ id: 'doctor_submit_button' })}
            </span>
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default DoctorOnboardingModal;
