import { Checkbox, UploadFile, message } from 'antd';
import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { useIntl } from 'react-intl';

import { UploadGroup } from '@/components/ui';
import { useParallelFileUpload } from '@/hooks';
import { UploadFileWithId, UploadProgress } from '@/types/utils';

import styles from './StepPharmacyDocuments.module.scss';

export interface StepPharmacyDocumentsProps {
  onCanSubmitChange?: (can: boolean) => void;
  onUploadedUrlsChange?: (urls: {
    businessLicense: string[];
    pharmacyPracticeCert: string[];
    drugDistributionCert: string[];
    goodDrugCert: string[];
  }) => void;
  reset?: boolean;
}

export function StepPharmacyDocuments({
  onCanSubmitChange,
  onUploadedUrlsChange,
  reset = false
}: StepPharmacyDocumentsProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [businessLicense, setBusinessLicense] = React.useState<UploadFile[]>([]);
  const [pharmacyPracticeCert, setPharmacyPracticeCert] = React.useState<UploadFile[]>([]);
  const [drugDistributionCert, setDrugDistributionCert] = React.useState<UploadFile[]>([]);
  const [goodDrugCert, setGoodDrugCert] = React.useState<UploadFile[]>([]);
  const [agree, setAgree] = React.useState(false);

  // Track uploaded file URLs
  const [uploadedUrls, setUploadedUrls] = React.useState<{
    businessLicense: string[];
    pharmacyPracticeCert: string[];
    drugDistributionCert: string[];
    goodDrugCert: string[];
  }>({
    businessLicense: [],
    pharmacyPracticeCert: [],
    drugDistributionCert: [],
    goodDrugCert: []
  });

  // Track uploaded files to prevent duplicates using ref
  const uploadedFilesRef = useRef<Set<string>>(new Set());

  // Debounce timer to prevent multiple rapid calls
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Reset all state when reset prop changes to true
  useEffect(() => {
    if (reset) {
      setBusinessLicense([]);
      setPharmacyPracticeCert([]);
      setDrugDistributionCert([]);
      setGoodDrugCert([]);
      setAgree(false);
      setUploadedUrls({
        businessLicense: [],
        pharmacyPracticeCert: [],
        drugDistributionCert: [],
        goodDrugCert: []
      });
      uploadedFilesRef.current.clear();
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    }
  }, [reset]);

  // Memoize upload callbacks
  const uploadCallbacks = useMemo(
    () => ({
      onProgress: () => {},
      onOverallProgress: () => {},
      onComplete: (results: UploadProgress[]) => {
        const successCount = results.filter((r) => r.status === 'completed').length;
        const errorCount = results.filter((r) => r.status === 'error').length;

        const newUploadedFiles = results.filter((r) => r.status === 'completed').map((r) => r.fileId);
        newUploadedFiles.forEach((fileId) => uploadedFilesRef.current.add(fileId));

        const successfulUploads = results.filter((r) => r.status === 'completed' && r.uploadedUrl);
        const businessLicenseUrls = successfulUploads
          .filter((r) => r.fileId.startsWith('businessLicense-'))
          .map((r) => r.uploadedUrl!);
        const pharmacyPracticeCertUrls = successfulUploads
          .filter((r) => r.fileId.startsWith('pharmacyPracticeCert-'))
          .map((r) => r.uploadedUrl!);
        const drugDistributionCertUrls = successfulUploads
          .filter((r) => r.fileId.startsWith('drugDistributionCert-'))
          .map((r) => r.uploadedUrl!);
        const goodDrugCertUrls = successfulUploads
          .filter((r) => r.fileId.startsWith('goodDrugCert-'))
          .map((r) => r.uploadedUrl!);

        if (businessLicenseUrls.length > 0) {
          setUploadedUrls((prev) => ({ ...prev, businessLicense: [...prev.businessLicense, ...businessLicenseUrls] }));
        }
        if (pharmacyPracticeCertUrls.length > 0) {
          setUploadedUrls((prev) => ({
            ...prev,
            pharmacyPracticeCert: [...prev.pharmacyPracticeCert, ...pharmacyPracticeCertUrls]
          }));
        }
        if (drugDistributionCertUrls.length > 0) {
          setUploadedUrls((prev) => ({
            ...prev,
            drugDistributionCert: [...prev.drugDistributionCert, ...drugDistributionCertUrls]
          }));
        }
        if (goodDrugCertUrls.length > 0) {
          setUploadedUrls((prev) => ({ ...prev, goodDrugCert: [...prev.goodDrugCert, ...goodDrugCertUrls] }));
        }

        if (successCount > 0) {
          message.success(`${successCount} file(s) uploaded successfully`);
        }
        if (errorCount > 0) {
          message.error(`${errorCount} file(s) failed to upload`);
        }
      },
      onError: (error: string) => {
        message.error(`Upload error: ${error}`);
      }
    }),
    []
  );

  const { uploadFiles, isUploading } = useParallelFileUpload(uploadCallbacks);

  // Memoize can submit calculation
  const canSubmit = useMemo(() => {
    return (
      businessLicense.length > 0 &&
      pharmacyPracticeCert.length > 0 &&
      drugDistributionCert.length > 0 &&
      goodDrugCert.length > 0 &&
      agree &&
      !isUploading
    );
  }, [
    businessLicense.length,
    pharmacyPracticeCert.length,
    drugDistributionCert.length,
    goodDrugCert.length,
    agree,
    isUploading
  ]);

  // Trigger modal resize when content changes
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 10);
    return () => clearTimeout(timer);
  }, [businessLicense, pharmacyPracticeCert, drugDistributionCert, goodDrugCert, isUploading]);

  useEffect(() => {
    onCanSubmitChange?.(canSubmit);
  }, [canSubmit, onCanSubmitChange]);

  // Notify parent of uploaded URLs
  useEffect(() => {
    onUploadedUrlsChange?.(uploadedUrls);
  }, [uploadedUrls, onUploadedUrlsChange]);

  // Internal file change handler
  const handleFileChangeInternal = useCallback(
    async (
      fileList: UploadFile[],
      category: 'businessLicense' | 'pharmacyPracticeCert' | 'drugDistributionCert' | 'goodDrugCert'
    ) => {
      const currentFileIds = fileList.map((file) => `${category}-${file.uid}`);
      Array.from(uploadedFilesRef.current).forEach((fileId) => {
        if (!currentFileIds.includes(fileId)) {
          uploadedFilesRef.current.delete(fileId);
        }
      });

      const currentFileCount = fileList.length;
      const currentUrlCount = uploadedUrls[category].length;
      if (currentFileCount < currentUrlCount) {
        setUploadedUrls((prev) => ({ ...prev, [category]: prev[category].slice(0, currentFileCount) }));
      }

      if (fileList.length > 0) {
        const filesToUpload: UploadFileWithId[] = fileList
          .filter((file) => file.originFileObj)
          .map((file) => ({
            id: `${category}-${file.uid}`,
            file: file.originFileObj as File,
            category
          }))
          .filter((fileWithId) => !uploadedFilesRef.current.has(fileWithId.id));

        if (filesToUpload.length > 0) {
          try {
            const uploadResults = await uploadFiles(filesToUpload);
            const successCount = uploadResults.filter((r) => r.status === 'completed').length;

            if (successCount > 0) {
              if (category === 'businessLicense') {
                setBusinessLicense(fileList);
              } else if (category === 'pharmacyPracticeCert') {
                setPharmacyPracticeCert(fileList);
              } else if (category === 'drugDistributionCert') {
                setDrugDistributionCert(fileList);
              } else {
                setGoodDrugCert(fileList);
              }
            }
          } catch {
            // Error handled by message system
          }
        } else {
          if (category === 'businessLicense') {
            setBusinessLicense(fileList);
          } else if (category === 'pharmacyPracticeCert') {
            setPharmacyPracticeCert(fileList);
          } else if (category === 'drugDistributionCert') {
            setDrugDistributionCert(fileList);
          } else {
            setGoodDrugCert(fileList);
          }
        }
      } else {
        if (category === 'businessLicense') {
          setBusinessLicense([]);
        } else if (category === 'pharmacyPracticeCert') {
          setPharmacyPracticeCert([]);
        } else if (category === 'drugDistributionCert') {
          setDrugDistributionCert([]);
        } else {
          setGoodDrugCert([]);
        }

        setUploadedUrls((prev) => ({ ...prev, [category]: [] }));
      }
    },
    [uploadFiles, uploadedUrls]
  );

  // Separate handlers for file addition and removal
  const handleFileAdd = useCallback(
    (
      fileList: UploadFile[],
      category: 'businessLicense' | 'pharmacyPracticeCert' | 'drugDistributionCert' | 'goodDrugCert'
    ) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        handleFileChangeInternal(fileList, category);
      }, 300);
    },
    [handleFileChangeInternal]
  );

  const handleFileRemove = useCallback(
    (
      fileList: UploadFile[],
      category: 'businessLicense' | 'pharmacyPracticeCert' | 'drugDistributionCert' | 'goodDrugCert'
    ) => {
      handleFileChangeInternal(fileList, category);
    },
    [handleFileChangeInternal]
  );

  // Memoize the onChange and onRemove callbacks for each category
  const handleBusinessLicenseAdd = useCallback(
    (fileList: UploadFile[]) => handleFileAdd(fileList, 'businessLicense'),
    [handleFileAdd]
  );
  const handleBusinessLicenseRemove = useCallback(
    (fileList: UploadFile[]) => handleFileRemove(fileList, 'businessLicense'),
    [handleFileRemove]
  );

  const handlePharmacyPracticeCertAdd = useCallback(
    (fileList: UploadFile[]) => handleFileAdd(fileList, 'pharmacyPracticeCert'),
    [handleFileAdd]
  );
  const handlePharmacyPracticeCertRemove = useCallback(
    (fileList: UploadFile[]) => handleFileRemove(fileList, 'pharmacyPracticeCert'),
    [handleFileRemove]
  );

  const handleDrugDistributionCertAdd = useCallback(
    (fileList: UploadFile[]) => handleFileAdd(fileList, 'drugDistributionCert'),
    [handleFileAdd]
  );
  const handleDrugDistributionCertRemove = useCallback(
    (fileList: UploadFile[]) => handleFileRemove(fileList, 'drugDistributionCert'),
    [handleFileRemove]
  );

  const handleGoodDrugCertAdd = useCallback(
    (fileList: UploadFile[]) => handleFileAdd(fileList, 'goodDrugCert'),
    [handleFileAdd]
  );
  const handleGoodDrugCertRemove = useCallback(
    (fileList: UploadFile[]) => handleFileRemove(fileList, 'goodDrugCert'),
    [handleFileRemove]
  );

  return (
    <div>
      {/* Section Header */}
      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle}>{formatMessage({ id: 'pharmacy_documents_section_title' })}</h3>
        <p className={styles.sectionSubtitle}>
          {formatMessage({ id: 'pharmacy_documents_required_subtitle' })} <span className={styles.required}>*</span>
        </p>
      </div>

      {/* Upload Section with Background */}
      <div className={styles.uploadSection}>
        <div className={styles.uploadContainer}>
          <div className={styles.tile}>
            <UploadGroup
              fileList={businessLicense}
              onChange={handleBusinessLicenseAdd}
              onRemove={handleBusinessLicenseRemove}
              multiple
              label={formatMessage({ id: 'business_license_label' })}
              hint={formatMessage({ id: 'upload_file_hint' })}
              required
              customStyles={{ label: { height: '32px' } }}
            />
          </div>

          <div className={styles.tile}>
            <UploadGroup
              fileList={pharmacyPracticeCert}
              onChange={handlePharmacyPracticeCertAdd}
              onRemove={handlePharmacyPracticeCertRemove}
              multiple
              label={formatMessage({ id: 'pharmacy_practice_certificate_label' })}
              hint={formatMessage({ id: 'upload_file_hint' })}
              required
              customStyles={{ label: { height: '32px' } }}
            />
          </div>

          <div className={styles.tile}>
            <UploadGroup
              fileList={drugDistributionCert}
              onChange={handleDrugDistributionCertAdd}
              onRemove={handleDrugDistributionCertRemove}
              multiple
              label={formatMessage({ id: 'drug_distribution_certificate_label' })}
              hint={formatMessage({ id: 'upload_file_hint' })}
              required
              customStyles={{ label: { height: '32px' } }}
            />
          </div>

          <div className={styles.tile}>
            <UploadGroup
              fileList={goodDrugCert}
              onChange={handleGoodDrugCertAdd}
              onRemove={handleGoodDrugCertRemove}
              multiple
              label={formatMessage({ id: 'good_drug_certificate_label' })}
              hint={formatMessage({ id: 'upload_file_hint' })}
              required
              customStyles={{ label: { height: '32px' } }}
            />
          </div>
        </div>
      </div>

      {/* Loading Display */}
      {isUploading && (
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <span>Đang tải ...</span>
        </div>
      )}

      <div className={styles.footer}>
        <Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)}>
          {formatMessage({ id: 'legal_commitment_text' })}
        </Checkbox>
      </div>
    </div>
  );
}

export default StepPharmacyDocuments;
