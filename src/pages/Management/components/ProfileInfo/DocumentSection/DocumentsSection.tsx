import { Button, Form, Tag, Upload, UploadFile } from 'antd';
import type { FormInstance } from 'antd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useMeAtom } from '@/atoms';
import { messageError } from '@/hooks/utils/message';
import { useParallelFileUpload } from '@/hooks/utils/useParallelFileUpload';
import type { UploadCategory, UploadFileWithId, UploadProgress } from '@/types/upload';
import { ROLES } from '@/utils';

import { DeleteOutlined, FileImageOutlined, FilePdfOutlined } from '@ant-design/icons';

import styles from './DocumentsSection.module.scss';

interface DocumentsSectionProps {
  form: FormInstance;
  onDocumentChange?: () => void;
}

export default function DocumentsSection({ form, onDocumentChange }: DocumentsSectionProps) {
  const { meInfo } = useMeAtom();
  const uploadedFilesRef = useRef<Set<string>>(new Set());

  const [businessLicense, setBusinessLicense] = useState<UploadFile[]>([]);
  const [certifications, setCertifications] = useState<UploadFile[]>([]);
  const [distributionCert, setDistributionCert] = useState<UploadFile[]>([]);
  const [goodsPractice, setGoodsPractice] = useState<UploadFile[]>([]);

  useEffect(() => {
    if (meInfo) {
      if (meInfo.role === ROLES.DOCTOR) {
        const certFiles: UploadFile[] = (meInfo.certificate || []).map((url, index) => ({
          uid: `cert-${index}`,
          name: url.split('/').pop() || `certificate-${index}.jpg`,
          status: 'done',
          url
        }));
        const otherCertFiles: UploadFile[] = (meInfo.other_certificate || []).map((url, index) => ({
          uid: `other-cert-${index}`,
          name: url.split('/').pop() || `other-certificate-${index}.jpg`,
          status: 'done',
          url
        }));

        setCertifications(certFiles);
        setGoodsPractice(otherCertFiles);
        form.setFieldsValue({
          certificate: meInfo.certificate || [],
          other_certificate: meInfo.other_certificate || []
        });
      } else if (meInfo.role === ROLES.PHARMACY) {
        const pharmacyInfo = meInfo;
        const businessLicenseFiles: UploadFile[] = (pharmacyInfo.business_license || []).map(
          (url: string, index: number) => ({
            uid: `business-${index}`,
            name: url.split('/').pop() || `business-license-${index}.pdf`,
            status: 'done',
            url
          })
        );
        const certFiles: UploadFile[] = (pharmacyInfo.cert_of_eligibility_pharmacy || []).map(
          (url: string, index: number) => ({
            uid: `pharmacy-cert-${index}`,
            name: url.split('/').pop() || `pharmacy-cert-${index}.jpg`,
            status: 'done',
            url
          })
        );
        const distCertFiles: UploadFile[] = (pharmacyInfo.cert_drug_distribution || []).map(
          (url: string, index: number) => ({
            uid: `dist-cert-${index}`,
            name: url.split('/').pop() || `dist-cert-${index}.pdf`,
            status: 'done',
            url
          })
        );
        const goodsFiles: UploadFile[] = (pharmacyInfo.cert_good_medicine || []).map((url: string, index: number) => ({
          uid: `goods-${index}`,
          name: url.split('/').pop() || `goods-${index}.jpg`,
          status: 'done',
          url
        }));

        setBusinessLicense(businessLicenseFiles);
        setCertifications(certFiles);
        setDistributionCert(distCertFiles);
        setGoodsPractice(goodsFiles);
        form.setFieldsValue({
          business_license: pharmacyInfo.business_license || [],
          cert_of_eligibility_pharmacy: pharmacyInfo.cert_of_eligibility_pharmacy || [],
          cert_drug_distribution: pharmacyInfo.cert_drug_distribution || [],
          cert_good_medicine: pharmacyInfo.cert_good_medicine || []
        });
      }
    }
  }, [meInfo, form]);

  const getFieldNameFromCategory = useCallback(
    (category: UploadCategory): string => {
      switch (category) {
        case 'businessLicense':
          // Pharmacy: business_license
          return 'business_license';
        case 'pharmacyPracticeCert':
          // Pharmacy: cert_of_eligibility_pharmacy
          return 'cert_of_eligibility_pharmacy';
        case 'drugDistributionCert':
          // Pharmacy: cert_drug_distribution
          return 'cert_drug_distribution';
        case 'goodDrugCert':
          // Doctor: other_certificate, Pharmacy: cert_good_medicine
          return meInfo?.role === ROLES.DOCTOR ? 'other_certificate' : 'cert_good_medicine';
        case 'license':
          // Doctor: certificate
          return 'certificate';
        case 'others':
        default:
          return category;
      }
    },
    [meInfo?.role]
  );

  const uploadCallbacks = useMemo(
    () => ({
      onProgress: () => {},
      onOverallProgress: () => {},
      onComplete: (results: UploadProgress[]) => {
        const errorCount = results.filter((r) => r.status === 'error').length;

        const newUploadedFiles = results.filter((r) => r.status === 'completed').map((r) => r.fileId);
        newUploadedFiles.forEach((fileId) => uploadedFilesRef.current.add(fileId));

        // Update form with uploaded URLs
        results.forEach((result) => {
          if (result.status === 'completed' && result.uploadedUrl) {
            const category = result.fileId.split('-')[0] as UploadCategory;
            const fieldName = getFieldNameFromCategory(category);
            const currentUrls = form.getFieldValue(fieldName) || [];

            if (!currentUrls.includes(result.uploadedUrl)) {
              form.setFieldValue(fieldName, [...currentUrls, result.uploadedUrl]);
              onDocumentChange?.();
            }
          }
        });

        if (errorCount > 0) {
          messageError('Tải lên thất bại', `${errorCount} file(s) failed to upload`);
        }
      },
      onError: (error: string) => {
        messageError('Lỗi tải lên', error);
      }
    }),
    [form, getFieldNameFromCategory, onDocumentChange]
  );

  const { uploadFiles } = useParallelFileUpload(uploadCallbacks);

  const getFileIcon = (file: UploadFile) => {
    const isPdf = file.name?.endsWith('.pdf') || file.type === 'application/pdf';
    return isPdf ? <FilePdfOutlined className={styles.iconPdf} /> : <FileImageOutlined className={styles.iconImage} />;
  };

  const getDisplayFileName = (name?: string) => {
    if (!name) return '';
    // Remove leading numeric prefix followed by underscore, e.g. "1764002456_Screenshot.png" -> "Screenshot.png"
    return decodeURIComponent(name.replace(/^\d+_/, ''));
  };

  const handleFileChange = useCallback(
    async (fileList: UploadFile[], category: UploadCategory) => {
      const currentFileIds = fileList.map((file) => `${category}-${file.uid}`);
      uploadedFilesRef.current.forEach((fileId) => {
        if (!currentFileIds.includes(fileId)) {
          uploadedFilesRef.current.delete(fileId);
        }
      });

      if (fileList.length > 0) {
        const filesToUpload: UploadFileWithId[] = fileList
          .filter((file) => file.originFileObj)
          .map((file) => ({
            id: `${category}-${file.uid}`,
            file: file.originFileObj as File,
            category:
              category === 'pharmacyPracticeCert'
                ? 'license'
                : category === 'goodDrugCert'
                  ? 'goodDrugCert'
                  : (category as UploadCategory)
          }))
          .filter((fileWithId) => !uploadedFilesRef.current.has(fileWithId.id));

        if (filesToUpload.length > 0) {
          try {
            await uploadFiles(filesToUpload);
          } catch {
            // Error handled by message system
          }
        }

        if (category === 'businessLicense') {
          setBusinessLicense(fileList);
        } else if (category === 'pharmacyPracticeCert' || category === 'license') {
          setCertifications(fileList);
        } else if (category === 'drugDistributionCert') {
          setDistributionCert(fileList);
        } else {
          setGoodsPractice(fileList);
        }
      } else {
        // Clear URLs when files are removed
        const fieldName = getFieldNameFromCategory(category);
        form.setFieldsValue({ [fieldName]: [] });
        onDocumentChange?.();
        if (category === 'businessLicense') {
          setBusinessLicense([]);
        } else if (category === 'pharmacyPracticeCert' || category === 'license') {
          setCertifications([]);
        } else if (category === 'drugDistributionCert') {
          setDistributionCert([]);
        } else {
          setGoodsPractice([]);
        }
      }
    },
    [uploadFiles, form, onDocumentChange, getFieldNameFromCategory]
  );

  const FileRow = ({ file, onDelete }: { file: UploadFile; onDelete: () => void }) => {
    const isVerified = file.status === 'done' && file.url;
    return (
      <div className={styles.fileRow}>
        <div className={styles.fileInfo}>
          {getFileIcon(file)}
          <span className={styles.fileName}>{getDisplayFileName(file.name)}</span>
        </div>
        <div className={styles.fileActions}>
          {isVerified && <Tag color='green'>Đã xác thực</Tag>}
          <Button type='text' danger size='small' icon={<DeleteOutlined />} onClick={onDelete} />
        </div>
      </div>
    );
  };

  return (
    <div className={styles.section}>
      {/* Hidden fields to register document arrays in the form */}
      {meInfo?.role === ROLES.DOCTOR && (
        <>
          <Form.Item name='certificate' hidden noStyle>
            <input type='hidden' />
          </Form.Item>
          <Form.Item name='other_certificate' hidden noStyle>
            <input type='hidden' />
          </Form.Item>
        </>
      )}

      {meInfo?.role === ROLES.PHARMACY && (
        <>
          <Form.Item name='business_license' hidden noStyle>
            <input type='hidden' />
          </Form.Item>
          <Form.Item name='cert_of_eligibility_pharmacy' hidden noStyle>
            <input type='hidden' />
          </Form.Item>
          <Form.Item name='cert_drug_distribution' hidden noStyle>
            <input type='hidden' />
          </Form.Item>
          <Form.Item name='cert_good_medicine' hidden noStyle>
            <input type='hidden' />
          </Form.Item>
        </>
      )}
      <h3 className={styles.title}>Giấy phép</h3>

      {meInfo?.role === ROLES.PHARMACY && (
        <div className={styles.documentGroup}>
          <label className={styles.label}>Giấy phép Kinh doanh </label>
          <div className={styles.uploadArea}>
            <Upload.Dragger
              maxCount={1}
              accept='.pdf'
              className={styles.uploader}
              fileList={businessLicense}
              onChange={(info) => handleFileChange(info.fileList, 'businessLicense')}
              beforeUpload={() => false}
            >
              <p>Kéo thả file hoặc click để chọn</p>
              <p className={styles.hint}>Chỉ nhận file PDF</p>
            </Upload.Dragger>
          </div>
          {businessLicense.length > 0 && (
            <div className={styles.fileList}>
              {businessLicense.map((file) => (
                <FileRow
                  key={file.uid}
                  file={file}
                  onDelete={() =>
                    handleFileChange(
                      businessLicense.filter((f) => f.uid !== file.uid),
                      'businessLicense'
                    )
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className={styles.documentGroup}>
        <label className={styles.label}>
          <strong>
            {meInfo?.role === ROLES.DOCTOR ? 'Chứng chỉ hành nghề' : 'Giấy chứng nhận đủ điều kiện hành nghề dược'}
          </strong>
        </label>
        <div className={styles.uploadArea}>
          <Upload.Dragger
            maxCount={5}
            accept='.jpg,.png,.jpeg'
            className={styles.uploader}
            fileList={certifications?.map((it) => ({ ...it, name: getDisplayFileName(it.name) }))}
            onChange={(info) =>
              handleFileChange(info.fileList, meInfo?.role === ROLES.DOCTOR ? 'license' : 'pharmacyPracticeCert')
            }
            beforeUpload={() => false}
          >
            <p>Kéo thả file hoặc click để chọn</p>
            <p className={styles.hint}>Hỗ trợ JPG, PNG</p>
          </Upload.Dragger>
        </div>
        {certifications?.length > 0 && (
          <div className={styles.fileList}>
            {certifications?.map((file) => (
              <FileRow
                key={file.uid}
                file={file}
                onDelete={() =>
                  handleFileChange(
                    certifications.filter((f) => f.uid !== file.uid),
                    meInfo?.role === ROLES.DOCTOR ? 'license' : 'pharmacyPracticeCert'
                  )
                }
              />
            ))}
          </div>
        )}
      </div>

      {meInfo?.role === ROLES.PHARMACY && (
        <div className={styles.documentGroup}>
          <label className={styles.label}>Giấy chứng nhận phân phối thuốc</label>
          <div className={styles.uploadArea}>
            <Upload.Dragger
              maxCount={1}
              accept='.pdf'
              className={styles.uploader}
              fileList={distributionCert}
              onChange={(info) => handleFileChange(info.fileList, 'drugDistributionCert')}
              beforeUpload={() => false}
            >
              <p>Kéo thả file hoặc click để chọn</p>
              <p className={styles.hint}>Chỉ nhận file PDF</p>
            </Upload.Dragger>
          </div>
          {distributionCert.length > 0 && (
            <div className={styles.fileList}>
              {distributionCert.map((file) => (
                <FileRow
                  key={file.uid}
                  file={file}
                  onDelete={() =>
                    handleFileChange(
                      distributionCert.filter((f) => f.uid !== file.uid),
                      'drugDistributionCert'
                    )
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className={styles.documentGroup}>
        <label className={styles.label}>
          <strong>{meInfo?.role === ROLES.DOCTOR ? 'Hồ sơ chuyên môn khác' : 'Giấy chứng nhận thuốc tốt'}</strong>
        </label>
        <div className={styles.uploadArea}>
          <Upload.Dragger
            maxCount={5}
            accept='.jpg,.png,.jpeg'
            className={styles.uploader}
            fileList={goodsPractice?.map((it) => ({ ...it, name: getDisplayFileName(it.name) }))}
            onChange={(info) =>
              handleFileChange(info.fileList, meInfo?.role === ROLES.DOCTOR ? 'goodDrugCert' : 'goodDrugCert')
            }
            beforeUpload={() => false}
          >
            <p>Kéo thả file hoặc click để chọn</p>
            <p className={styles.hint}>Hỗ trợ JPG, PNG</p>
          </Upload.Dragger>
        </div>
        {goodsPractice.length > 0 && (
          <div className={styles.fileList}>
            {goodsPractice.map((file) => (
              <FileRow
                key={file.uid}
                file={file}
                onDelete={() =>
                  handleFileChange(
                    goodsPractice.filter((f) => f.uid !== file.uid),
                    meInfo?.role === ROLES.DOCTOR ? 'goodDrugCert' : 'goodDrugCert'
                  )
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
