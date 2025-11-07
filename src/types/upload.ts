export interface UploadSignRequest {
  file_name: string;
  size: number;
}

export interface UploadSignResponse {
  data: {
    upload_url: string;
    key: string;
    expire_at: number;
    content_type: string;
    file_type: string;
  };
  message: string;
  reason: string;
  metadata: string | null;
}

export interface UploadProgress {
  fileId: string;
  fileName: string;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
  uploadedUrl?: string;
}

export type UploadCategory =
  | 'license'
  | 'others'
  | 'businessLicense'
  | 'pharmacyPracticeCert'
  | 'drugDistributionCert'
  | 'goodDrugCert';

export interface UploadFileWithId {
  id: string;
  file: File;
  category: UploadCategory;
}
