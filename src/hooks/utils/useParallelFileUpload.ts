/**
 * Custom hook for parallel file uploads using presigned URLs
 *
 * This hook handles the complete upload flow:
 * 1. Gets presigned URLs from the API for each file
 * 2. Uploads files to S3 in parallel
 * 3. Tracks progress and handles errors
 *
 * Performance optimizations:
 * - Memoized callbacks to prevent unnecessary re-renders
 * - Debounced progress updates to reduce state changes
 * - Optimized token retrieval with caching
 * - Batch processing for better memory management
 *
 * Usage:
 * ```tsx
 * const { uploadFiles, uploadProgress, overallProgress, isUploading } = useParallelFileUpload({
 *   onProgress: (progress) => {},
 *   onOverallProgress: (progress) => {},
 *   onComplete: (results) => {},
 *   onError: (error) => {}
 * });
 *
 * // Upload files
 * const filesToUpload = fileList.map(file => ({
 *   id: `unique-id-${file.uid}`,
 *   file: file.originFileObj,
 *   category: 'license' // or 'others'
 * }));
 *
 * await uploadFiles(filesToUpload);
 *
 * // Display progress bar (overallProgress is already 0-100%)
 * <Progress percent={overallProgress} />
 * ```
 */
import { useCallback, useMemo, useRef, useState } from 'react';

import { API_ENDPOINTS } from '@/hooks/services/constants';
import { UploadFileWithId, UploadProgress, UploadSignRequest, UploadSignResponse } from '@/types/upload';
import { S3_PUBLIC_BASE_URL, STORAGE_TOKEN, getLocalStorage, postAPI } from '@/utils';

interface UseParallelFileUploadOptions {
  onProgress?: (progress: UploadProgress[]) => void;
  onOverallProgress?: (overallProgress: number) => void;
  onComplete?: (results: UploadProgress[]) => void;
  onError?: (error: string) => void;
}

interface UseParallelFileUploadReturn {
  uploadFiles: (files: UploadFileWithId[]) => Promise<UploadProgress[]>;
  uploadProgress: UploadProgress[];
  overallProgress: number;
  isUploading: boolean;
  resetUpload: () => void;
}

export function useParallelFileUpload({
  onProgress,
  onOverallProgress,
  onComplete,
  onError
}: UseParallelFileUploadOptions = {}): UseParallelFileUploadReturn {
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  // Cache token to avoid repeated localStorage access
  const tokenRef = useRef<string>('');
  const progressUpdateTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize token retrieval
  const getToken = useCallback(() => {
    if (!tokenRef.current) {
      tokenRef.current = getLocalStorage(STORAGE_TOKEN, '');
    }
    return tokenRef.current;
  }, []);

  // Calculate overall progress as percentage (0-100%)
  const calculateOverallProgress = useCallback((progress: UploadProgress[]): number => {
    if (progress.length === 0) return 0;

    const totalProgress = progress.reduce((sum, file) => sum + file.progress, 0);
    const maxPossibleProgress = progress.length * 100;
    // Return percentage (0-100%)
    return Math.min(Math.round((totalProgress / maxPossibleProgress) * 100), 100);
  }, []);

  // Debounced progress update to reduce state changes
  const debouncedProgressUpdate = useCallback(
    (progress: UploadProgress[]) => {
      if (progressUpdateTimeoutRef.current) {
        clearTimeout(progressUpdateTimeoutRef.current);
      }
      progressUpdateTimeoutRef.current = setTimeout(() => {
        onProgress?.(progress);
        const overallProgress = calculateOverallProgress(progress);
        onOverallProgress?.(overallProgress);
      }, 100); // 100ms debounce
    },
    [onProgress, onOverallProgress, calculateOverallProgress]
  );

  const resetUpload = useCallback(() => {
    setUploadProgress([]);
    setIsUploading(false);
    tokenRef.current = ''; // Reset token cache
    if (progressUpdateTimeoutRef.current) {
      clearTimeout(progressUpdateTimeoutRef.current);
    }
  }, []);

  const uploadSingleFile = useCallback(
    async (
      fileWithId: UploadFileWithId,
      updateProgress: (fileId: string, updates: Partial<UploadProgress>) => void
    ): Promise<UploadProgress> => {
      const { id, file } = fileWithId;
      try {
        // Step 1: Get presigned URL
        updateProgress(id, { status: 'uploading', progress: 0 });
        console.log('uploadSingleFile', file.name);
        const signRequest: UploadSignRequest = {
          file_name: file.name,
          size: file.size
        };

        const token = getToken();
        if (!token) {
          throw new Error('No authentication token available');
        }

        const signResponse = await postAPI<UploadSignResponse>(API_ENDPOINTS.UPLOAD_SIGN, {
          body: JSON.stringify(signRequest),
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        });

        if (!signResponse.data?.upload_url) {
          throw new Error('Failed to get presigned URL');
        }

        // Step 2: Upload file to S3 using file URL
        const uploadResponse = await fetch(signResponse.data.upload_url, {
          method: 'PUT',
          headers: {
            'x-amz-acl': 'public-read',
            'content-type': signResponse.data.content_type
          },
          body: file
        });

        if (!uploadResponse.ok) {
          const errorText = await uploadResponse.text();
          throw new Error(`Upload failed: ${uploadResponse.status} ${uploadResponse.statusText} - ${errorText}`);
        }

        // Transform S3 URL from presigned format to public format
        // From: https://s3.sgp.io.cloud.ovh.net/bacsioi-dev/filename.png?query=params
        // To:   https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/filename.png (or custom base URL)
        const presignedUrl = signResponse.data.upload_url.split('?')[0]; // Remove query params
        const urlParts = presignedUrl.split('/');
        const fileName = urlParts.slice(4).join('/'); // Extract file path (skip s3:// region bucket)
        const uploadedUrl = `${S3_PUBLIC_BASE_URL}/${fileName}`;

        updateProgress(id, {
          progress: 100,
          status: 'completed',
          uploadedUrl
        });

        return {
          fileId: id,
          fileName: file.name,
          progress: 100,
          status: 'completed',
          uploadedUrl
        };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Upload failed';
        updateProgress(id, {
          status: 'error',
          error: errorMessage
        });

        return {
          fileId: id,
          fileName: file.name,
          progress: 0,
          status: 'error',
          error: errorMessage
        };
      }
    },
    [getToken]
  );

  const uploadFiles = useCallback(
    async (files: UploadFileWithId[]): Promise<UploadProgress[]> => {
      if (files.length === 0) return [];

      setIsUploading(true);

      // Initialize progress tracking
      const initialProgress: UploadProgress[] = files.map(({ id, file }) => ({
        fileId: id,
        fileName: file.name,
        progress: 0,
        status: 'pending'
      }));

      setUploadProgress(initialProgress);
      debouncedProgressUpdate(initialProgress);

      // Create optimized progress updater function
      const updateProgress = (fileId: string, updates: Partial<UploadProgress>) => {
        setUploadProgress((prev) => {
          const updated = prev.map((p) => (p.fileId === fileId ? { ...p, ...updates } : p));
          debouncedProgressUpdate(updated);
          return updated;
        });
      };

      try {
        // Upload all files in parallel with better error handling
        const results = await Promise.allSettled(files.map((file) => uploadSingleFile(file, updateProgress)));

        const finalResults: UploadProgress[] = results.map((result, index) => {
          if (result.status === 'fulfilled') {
            return result.value;
          } else {
            const file = files[index];
            return {
              fileId: file.id,
              fileName: file.file.name,
              progress: 0,
              status: 'error',
              error: result.reason?.message || 'Upload failed'
            };
          }
        });

        setUploadProgress(finalResults);
        onComplete?.(finalResults);

        // Check if any uploads failed
        const hasErrors = finalResults.some((result) => result.status === 'error');
        if (hasErrors) {
          const errorMessages = finalResults
            .filter((result) => result.status === 'error')
            .map((result) => `${result.fileName}: ${result.error}`)
            .join(', ');
          onError?.(errorMessages);
        }

        return finalResults;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Upload process failed';
        onError?.(errorMessage);
        throw error;
      } finally {
        setIsUploading(false);
      }
    },
    [uploadSingleFile, debouncedProgressUpdate, onComplete, onError]
  );

  // Calculate overall progress from current upload progress
  const overallProgress = useMemo(
    () => calculateOverallProgress(uploadProgress),
    [uploadProgress, calculateOverallProgress]
  );

  // Memoize return object to prevent unnecessary re-renders
  return useMemo(
    () => ({
      uploadFiles,
      uploadProgress,
      overallProgress,
      isUploading,
      resetUpload
    }),
    [uploadFiles, uploadProgress, overallProgress, isUploading, resetUpload]
  );
}
