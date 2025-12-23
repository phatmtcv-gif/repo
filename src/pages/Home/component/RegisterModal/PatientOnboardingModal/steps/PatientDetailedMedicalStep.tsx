import { Checkbox, Form, Input, Select, Upload, UploadFile } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { messageError } from '@/hooks/utils/message';
import { useParallelFileUpload } from '@/hooks/utils/useParallelFileUpload';
import { UploadFileWithId } from '@/types/upload';

import { DeleteOutlined, FileTextOutlined, PlusOutlined } from '@ant-design/icons';

import { COMMON_CONDITIONS } from '../constants';
import type { DiseaseRecord } from '../types';
import styles from './PatientDetailedMedicalStep.module.scss';

interface DiseaseRecordState {
  id: string;
  recordTitle: string;
  disease: string;
  notes: string;
  fileList: UploadFile[];
  uploadedUrls: string[];
}

interface PatientDetailedMedicalStepProps {
  value?: DiseaseRecord[];
  onChange?: (value: DiseaseRecord[]) => void;
  onUploadingChange?: (isUploading: boolean) => void;
}

export function PatientDetailedMedicalStep({
  value = [],
  onChange,
  onUploadingChange
}: PatientDetailedMedicalStepProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [diseaseRecords, setDiseaseRecords] = useState<DiseaseRecordState[]>([]);
  const [selectedDisease, setSelectedDisease] = useState<string | null>(null);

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

  // Notify parent about uploading state
  useEffect(() => {
    onUploadingChange?.(isUploading);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUploading]);

  // Initialize from form value (only once on mount)
  useEffect(() => {
    if (value && value.length > 0 && diseaseRecords.length === 0) {
      const initialRecords: DiseaseRecordState[] = value.map((record) => ({
        id: record.id,
        recordTitle: record.recordTitle || '',
        disease: record.disease,
        notes: record.notes,
        fileList: [],
        uploadedUrls: record.documents
      }));
      setDiseaseRecords(initialRecords);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync disease records to form value
  useEffect(() => {
    const formValue: DiseaseRecord[] = diseaseRecords.map((record) => ({
      id: record.id,
      recordTitle: record.recordTitle,
      disease: record.disease,
      notes: record.notes,
      documents: record.uploadedUrls
    }));
    onChange?.(formValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diseaseRecords]);

  // Handle disease selection from dropdown
  const handleDiseaseSelect = useCallback((diseaseId: string) => {
    const disease = COMMON_CONDITIONS.find((c) => c.id === diseaseId);
    if (!disease) return;

    // Create new disease record with default record title
    const newRecord: DiseaseRecordState = {
      id: `disease-${Date.now()}`,
      recordTitle: disease.label, // Use disease label as default record title
      disease: disease.label,
      notes: '',
      fileList: [],
      uploadedUrls: []
    };

    setDiseaseRecords((prev) => [...prev, newRecord]);
    setSelectedDisease(null); // Reset dropdown
  }, []);

  // Delete a disease record
  const handleDeleteRecord = useCallback((recordId: string) => {
    setDiseaseRecords((records) => records.filter((r) => r.id !== recordId));
  }, []);

  // Update notes for a specific record
  const handleNotesChange = useCallback((recordId: string, notes: string) => {
    setDiseaseRecords((records) => records.map((r) => (r.id === recordId ? { ...r, notes } : r)));
  }, []);

  // Handle file upload for a specific record
  const handleFileUpload = useCallback(
    async (recordId: string, fileList: UploadFile[]) => {
      // Only upload NEW files that haven't been uploaded yet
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

          // Update file list with uploaded URLs and status, and accumulate uploadedUrls
          setDiseaseRecords((records) =>
            records.map((r) => {
              if (r.id === recordId) {
                const updatedFileList = r.fileList.map((file) => {
                  const uploadResult = uploadResults.find((result) => result.fileId === `${recordId}-${file.uid}`);
                  if (uploadResult && uploadResult.status === 'completed' && uploadResult.uploadedUrl) {
                    return {
                      ...file,
                      status: 'done' as const,
                      url: uploadResult.uploadedUrl
                    };
                  }
                  if (uploadResult && uploadResult.status === 'error') {
                    return {
                      ...file,
                      status: 'error' as const
                    };
                  }
                  return file;
                });

                const newUploadedUrls = uploadResults
                  .filter((result) => result.status === 'completed' && result.uploadedUrl)
                  .map((result) => result.uploadedUrl!);

                return {
                  ...r,
                  fileList: updatedFileList,
                  uploadedUrls: [...r.uploadedUrls, ...newUploadedUrls]
                };
              }
              return r;
            })
          );
        } catch (error) {
          console.error('Error uploading files:', error);
          // Update file status to error
          setDiseaseRecords((records) =>
            records.map((r) => {
              if (r.id === recordId) {
                return {
                  ...r,
                  fileList: r.fileList.map((file) => ({
                    ...file,
                    status: 'error' as const
                  }))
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

  // Handle file removal
  const handleFileRemove = useCallback((recordId: string, fileList: UploadFile[]) => {
    setDiseaseRecords((records) =>
      records.map((r) => {
        if (r.id === recordId) {
          // Find which file was removed and remove its URL
          const removedFiles = r.fileList.filter((oldFile) => !fileList.find((newFile) => newFile.uid === oldFile.uid));
          const removedUrls = removedFiles.map((file) => file.url).filter((url): url is string => !!url);
          const newUploadedUrls = r.uploadedUrls.filter((url) => !removedUrls.includes(url));

          return { ...r, fileList, uploadedUrls: newUploadedUrls };
        }
        return r;
      })
    );
  }, []);

  return (
    <>
      {/* Searchable Dropdown */}
      <Form.Item label={formatMessage({ id: 'onboarding_symptoms_label' })} className={styles.dropdownFormItem}>
        <Select
          value={selectedDisease}
          onChange={handleDiseaseSelect}
          placeholder={formatMessage({ id: 'onboarding_search_symptom_placeholder' })}
          options={COMMON_CONDITIONS.map((c) => ({
            value: c.id,
            label: c.label
          }))}
          showSearch
          size='large'
          filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
        />
      </Form.Item>

      {/* Repeatable Disease Sections */}
      {diseaseRecords.map((record, index) => (
        <div key={record.id} className={styles.diseaseRecord} style={{ marginTop: index === 0 ? '16px' : undefined }}>
          {/* Disease Name */}
          <div className={styles.diseaseItem}>
            <label className={styles.label}>{formatMessage({ id: 'onboarding_diseases_label' })}</label>
            <Input
              value={record.disease}
              onChange={(e) =>
                setDiseaseRecords((records) =>
                  records.map((r) => (r.id === record.id ? { ...r, disease: e.target.value } : r))
                )
              }
              placeholder={formatMessage({ id: 'onboarding_diseases_label' })}
              size='large'
              className={styles.diseaseInput}
            />
          </div>

          {/* Notes Input */}
          <div className={styles.diseaseItem}>
            <label className={styles.label}>{formatMessage({ id: 'onboarding_notes_label' })}</label>
            <Input
              value={record.notes}
              onChange={(e) => handleNotesChange(record.id, e.target.value)}
              placeholder={formatMessage({ id: 'onboarding_notes_label' })}
              size='large'
              className={styles.notesInput}
            />
          </div>

          {/* File Upload */}
          <div className={styles.diseaseItem}>
            <label className={styles.label}>{formatMessage({ id: 'onboarding_documents_label' })}</label>
            <div className={styles.uploadSection}>
              {record.fileList.length > 0 && (
                <div className={styles.fileList}>
                  {record.fileList.map((file) => (
                    <div key={file.uid} className={styles.fileItem}>
                      <FileTextOutlined className={styles.fileIcon} />
                      <span className={styles.fileName}>{file.name}</span>
                      <DeleteOutlined
                        className={styles.fileDelete}
                        onClick={() => {
                          const newFileList = record.fileList.filter((f) => f.uid !== file.uid);
                          handleFileRemove(record.id, newFileList);
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
              {record.fileList.length === 0 && record.uploadedUrls.length === 0 && (
                <Upload
                  beforeUpload={(file) => {
                    // Convert File to UploadFile format and immediately add to state
                    const uploadFile: UploadFile = {
                      uid: `${Date.now()}-${Math.random()}`,
                      name: file.name,
                      status: 'uploading',
                      originFileObj: file
                    };

                    // Immediately update state with the new file
                    setDiseaseRecords((records) =>
                      records.map((r) => (r.id === record.id ? { ...r, fileList: [uploadFile] } : r))
                    );

                    // Then start upload
                    handleFileUpload(record.id, [uploadFile]);
                    return false; // Prevent auto upload
                  }}
                  showUploadList={false}
                  accept='.pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.webp'
                >
                  <button type='button' className={styles.uploadButton}>
                    <PlusOutlined /> {formatMessage({ id: 'onboarding_upload_document_button' })}
                  </button>
                </Upload>
              )}
            </div>
          </div>

          {/* Delete Section Button */}
          <div className={styles.deleteButtonContainer}>
            <button type='button' className={styles.deleteButton} onClick={() => handleDeleteRecord(record.id)}>
              <DeleteOutlined />
            </button>
          </div>
        </div>
      ))}

      {/* Loading indicator */}
      {isUploading && (
        <div className={styles.loadingContainer}>
          <span>Đang tải lên...</span>
        </div>
      )}

      {/* Confirmation Checkbox */}
      <Form.Item name='confirmation' valuePropName='checked' style={{ marginTop: '16px' }}>
        <Checkbox>{formatMessage({ id: 'legal_commitment_text' })}</Checkbox>
      </Form.Item>
    </>
  );
}

export default PatientDetailedMedicalStep;
