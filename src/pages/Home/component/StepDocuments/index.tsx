import { Checkbox, UploadFile, message } from 'antd';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useIntl } from 'react-intl';

import { UploadGroup } from '@/components/ui';
import { useParallelFileUpload } from '@/hooks';
import { messageError } from '@/hooks/utils/message';
import { UploadFileWithId, UploadProgress } from '@/types/utils';

import styles from './StepDocuments.module.scss';

export interface StepDocumentsProps {
  onCanSubmitChange?: (can: boolean) => void;
  onUploadedUrlsChange?: (urls: { license: string[]; others: string[] }) => void;
  reset?: boolean; // Add reset prop to trigger state reset
}

export function StepDocuments({
  onCanSubmitChange,
  onUploadedUrlsChange,
  reset = false
}: StepDocumentsProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [license, setLicense] = useState<UploadFile[]>([]);
  const [others, setOthers] = useState<UploadFile[]>([]);
  const [agree, setAgree] = useState(false);

  // Track uploaded file URLs
  const [uploadedUrls, setUploadedUrls] = useState<{
    license: string[];
    others: string[];
  }>({
    license: [],
    others: []
  });

  // Track uploaded files to prevent duplicates using ref to avoid recreation
  const uploadedFilesRef = useRef<Set<string>>(new Set());

  // Debounce timer to prevent multiple rapid calls (only for uploads)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Reset all state when reset prop changes to true
  useEffect(() => {
    if (reset) {
      // Reset file states
      setLicense([]);
      setOthers([]);
      setAgree(false);

      // Reset uploaded URLs
      setUploadedUrls({
        license: [],
        others: []
      });

      // Clear uploaded files tracking
      uploadedFilesRef.current.clear();

      // Clear any pending debounce timers
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    }
  }, [reset]);

  // Memoize upload callbacks to prevent unnecessary re-renders
  const uploadCallbacks = useMemo(
    () => ({
      onProgress: () => {
        // Individual file progress is handled by the hook
      },
      onOverallProgress: () => {
        // Overall progress tracking
      },
      onComplete: (results: UploadProgress[]) => {
        const successCount = results.filter((r) => r.status === 'completed').length;
        const errorCount = results.filter((r) => r.status === 'error').length;

        // Track successfully uploaded files
        const newUploadedFiles = results.filter((r) => r.status === 'completed').map((r) => r.fileId);

        newUploadedFiles.forEach((fileId) => uploadedFilesRef.current.add(fileId));

        // Map successful uploads to URLs by category
        const successfulUploads = results.filter((r) => r.status === 'completed' && r.uploadedUrl);
        const licenseUrls = successfulUploads.filter((r) => r.fileId.startsWith('license-')).map((r) => r.uploadedUrl!);
        const othersUrls = successfulUploads.filter((r) => r.fileId.startsWith('others-')).map((r) => r.uploadedUrl!);

        // Update uploaded URLs state
        if (licenseUrls.length > 0) {
          setUploadedUrls((prev) => ({
            ...prev,
            license: [...prev.license, ...licenseUrls]
          }));
        }
        if (othersUrls.length > 0) {
          setUploadedUrls((prev) => ({
            ...prev,
            others: [...prev.others, ...othersUrls]
          }));
        }

        if (successCount > 0) {
          message.success(`${successCount} file(s) uploaded successfully`);
        }
        if (errorCount > 0) {
          messageError('Tải lên thất bại', `${errorCount} file(s) failed to upload`);
        }
      },
      onError: (error: string) => {
        messageError('Lỗi tải lên', error);
      }
    }),
    []
  );

  const { uploadFiles, isUploading } = useParallelFileUpload(uploadCallbacks);

  // Trigger modal resize when content changes
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 10);
    return () => clearTimeout(timer);
  }, [license, others, isUploading]);

  // Memoize can submit calculation
  const canSubmit = useMemo(() => {
    return license.length > 0 && others.length > 0 && agree && !isUploading;
  }, [license.length, others.length, agree, isUploading]);

  useEffect(() => {
    onCanSubmitChange?.(canSubmit);
  }, [canSubmit, onCanSubmitChange]);

  // Notify parent of uploaded URLs
  useEffect(() => {
    onUploadedUrlsChange?.(uploadedUrls);
  }, [uploadedUrls, onUploadedUrlsChange]);

  // Internal file change handler (not debounced)
  const handleFileChangeInternal = useCallback(
    async (fileList: UploadFile[], category: 'license' | 'others') => {
      // Clean up uploaded files tracking when files are removed
      const currentFileIds = fileList.map((file) => `${category}-${file.uid}`);
      // Remove file IDs that are no longer in the current file list
      Array.from(uploadedFilesRef.current).forEach((fileId) => {
        if (!currentFileIds.includes(fileId)) {
          uploadedFilesRef.current.delete(fileId);
        }
      });

      // Clean up URLs for removed files
      const currentFileCount = fileList.length;
      const currentUrlCount = uploadedUrls[category].length;
      if (currentFileCount < currentUrlCount) {
        // Some files were removed, trim URLs to match current file count
        setUploadedUrls((prev) => ({
          ...prev,
          [category]: prev[category].slice(0, currentFileCount)
        }));
      }

      // Only upload NEW files that haven't been uploaded yet
      if (fileList.length > 0) {
        const filesToUpload: UploadFileWithId[] = fileList
          .filter((file) => file.originFileObj) // Only files with actual file objects
          .map((file) => ({
            id: `${category}-${file.uid}`,
            file: file.originFileObj as File,
            category
          }))
          .filter((fileWithId) => !uploadedFilesRef.current.has(fileWithId.id)); // Only upload new files

        if (filesToUpload.length > 0) {
          try {
            const uploadResults = await uploadFiles(filesToUpload);

            // Check individual file results
            const successCount = uploadResults.filter((r) => r.status === 'completed').length;

            // Only update state if at least one file succeeded
            if (successCount > 0) {
              // Update file state with successful files
              if (category === 'license') {
                setLicense(fileList);
              } else {
                setOthers(fileList);
              }
            }
          } catch {
            // Error handled by message system
          }
        } else {
          // If no new files to upload but files exist, still update state
          if (category === 'license') {
            setLicense(fileList);
          } else {
            setOthers(fileList);
          }
        }
      } else {
        // If no files, clear the state
        if (category === 'license') {
          setLicense([]);
        } else {
          setOthers([]);
        }

        // Clear URLs when no files
        setUploadedUrls((prev) => ({
          ...prev,
          [category]: []
        }));
      }
    },
    [uploadFiles, uploadedUrls] // Keep uploadFiles dependency for proper functionality
  );

  // Separate handlers for file addition and removal
  const handleFileAdd = useCallback(
    (fileList: UploadFile[], category: 'license' | 'others') => {
      // Clear existing timer
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      // Set new timer for debounced upload
      debounceTimerRef.current = setTimeout(() => {
        handleFileChangeInternal(fileList, category);
      }, 300); // 300ms debounce
    },
    [handleFileChangeInternal]
  );

  const handleFileRemove = useCallback(
    (fileList: UploadFile[], category: 'license' | 'others') => {
      handleFileChangeInternal(fileList, category);
    },
    [handleFileChangeInternal]
  );

  // Memoize the onChange callbacks to prevent recreation
  const handleLicenseAdd = useCallback((fileList: UploadFile[]) => handleFileAdd(fileList, 'license'), [handleFileAdd]);

  const handleLicenseRemove = useCallback(
    (fileList: UploadFile[]) => handleFileRemove(fileList, 'license'),
    [handleFileRemove]
  );

  const handleOthersAdd = useCallback((fileList: UploadFile[]) => handleFileAdd(fileList, 'others'), [handleFileAdd]);

  const handleOthersRemove = useCallback(
    (fileList: UploadFile[]) => handleFileRemove(fileList, 'others'),
    [handleFileRemove]
  );

  return (
    <div>
      <div className={styles.uploadContainer}>
        <div className={styles.tile}>
          <UploadGroup
            fileList={license}
            onChange={handleLicenseAdd}
            onRemove={handleLicenseRemove}
            multiple
            label={formatMessage({ id: 'professional_license_label' })}
            hint={formatMessage({ id: 'upload_file_hint' })}
            required
          />
        </div>

        <div className={styles.tile}>
          <UploadGroup
            fileList={others}
            multiple
            onChange={handleOthersAdd}
            onRemove={handleOthersRemove}
            label={formatMessage({ id: 'other_documents_label' })}
            hint={formatMessage({ id: 'upload_file_hint' })}
            required
          />
        </div>
      </div>

      {/* Simple Loading Display */}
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

export default StepDocuments;
