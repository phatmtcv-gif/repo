import { Upload, UploadFile } from 'antd';
import React, { memo, useCallback, useMemo } from 'react';

import { messageError } from '@/hooks/utils/message';

import { CloudUploadOutlined, DeleteOutlined, FileTextOutlined } from '@ant-design/icons';

import styles from './Upload.module.scss';

export interface UploadProps {
  /** File list state */
  fileList: UploadFile[];
  /** Callback when file list changes (for additions) */
  onChange: (fileList: UploadFile[]) => void;
  /** Callback when files are removed */
  onRemove?: (fileList: UploadFile[]) => void;
  /** Whether multiple files are allowed */
  multiple?: boolean;
  /** Accepted file types */
  accept?: string;
  /** Label text displayed above the upload area */
  label?: string;
  /** Upload text inside the upload area */
  text?: string;
  /** Upload hint text */
  hint?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Custom icon */
  icon?: React.ReactNode;
  /** Custom className */
  className?: string;
  /** Custom style */
  style?: React.CSSProperties;
  /** Custom styles for different parts of the component */
  customStyles?: {
    /** Custom styles for the dragger area */
    dragger?: React.CSSProperties;
    /** Custom styles for the label */
    label?: React.CSSProperties;
    /** Custom styles for the file list */
    fileList?: React.CSSProperties;
    /** Custom styles for individual file items */
    fileItem?: React.CSSProperties;
    /** Custom styles for the upload icon */
    icon?: React.CSSProperties;
    /** Custom styles for the hint text */
    hint?: React.CSSProperties;
  };
  /** File validation function */
  beforeUpload?: (file: File) => boolean | typeof Upload.LIST_IGNORE;
  /** Accepted file types for validation */
  acceptedTypes?: string[];
  /** Custom error messages */
  errorMessages?: {
    invalidType?: string;
    tooLarge?: string;
    imageTooLarge?: string;
    fileTooLarge?: string;
  };
}

const DEFAULT_ERROR_MESSAGES = {
  invalidType: 'Chỉ chấp nhận file PDF, Excel (.xls, .xlsx), và hình ảnh (.jpg, .png, .gif, .webp)',
  tooLarge: 'Dung lượng tệp vượt quá giới hạn cho phép',
  imageTooLarge: 'Hình ảnh không được vượt quá 10MB',
  fileTooLarge: 'File không được vượt quá 100MB'
};

const DEFAULT_ACCEPTED_TYPES = [
  'application/pdf',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp'
];

export const UploadComponent = memo(function UploadComponent({
  fileList,
  onChange,
  onRemove,
  multiple = false,
  accept = '.pdf,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.webp',
  label,
  hint = 'Tải lên',
  required = false,
  icon = <CloudUploadOutlined style={{ fontSize: '24px', color: '#212B36' }} />,
  className,
  style,
  customStyles,
  beforeUpload,
  acceptedTypes = DEFAULT_ACCEPTED_TYPES,
  errorMessages = DEFAULT_ERROR_MESSAGES
}: UploadProps): React.ReactElement {
  // Memoize validation function to prevent recreation on every render
  const defaultBeforeUpload = useCallback(
    (file: File) => {
      // Check file type
      if (!acceptedTypes.includes(file.type)) {
        messageError('Lỗi định dạng file', errorMessages.invalidType);
        return Upload.LIST_IGNORE;
      }

      // Check file size based on file type
      const isImage = file.type.startsWith('image/');
      const maxSizeForFile = isImage ? 10 * 1024 * 1024 : 100 * 1024 * 1024; // 10MB for images, 100MB for others

      if (file.size > maxSizeForFile) {
        const errorMessage = isImage ? errorMessages.imageTooLarge : errorMessages.fileTooLarge;
        messageError('Lỗi kích thước file', errorMessage);
        return Upload.LIST_IGNORE;
      }

      return true;
    },
    [acceptedTypes, errorMessages.invalidType, errorMessages.imageTooLarge, errorMessages.fileTooLarge]
  );

  const handleBeforeUpload = beforeUpload || defaultBeforeUpload;

  // Memoize remove handler to prevent unnecessary re-renders
  const handleRemove = useCallback(
    (file: UploadFile) => {
      const newFileList = fileList.filter((item) => item.uid !== file.uid);
      if (onRemove) {
        onRemove(newFileList);
      } else {
        onChange(newFileList);
      }
    },
    [fileList, onChange, onRemove]
  );

  // Memoize file icon function
  const getFileIcon = useCallback((file: UploadFile) => {
    if (file.type?.includes('pdf')) {
      return <FileTextOutlined style={{ color: '#ef4444', fontSize: '16px' }} />;
    }
    if (
      file.type?.includes('excel') ||
      file.type?.includes('spreadsheet') ||
      file.name?.endsWith('.xls') ||
      file.name?.endsWith('.xlsx')
    ) {
      return <FileTextOutlined style={{ color: '#059669', fontSize: '16px' }} />;
    }
    if (file.type?.includes('image')) {
      return <FileTextOutlined style={{ color: '#10b981', fontSize: '16px' }} />;
    }
    return <FileTextOutlined style={{ color: '#6b7280', fontSize: '16px' }} />;
  }, []);

  // Memoize upload change handler to prevent unnecessary re-renders
  const handleUploadChange = useCallback(
    ({ fileList: newFileList }: { fileList: UploadFile[] }) => {
      onChange(newFileList);
    },
    [onChange]
  );

  // Memoize file list rendering to prevent unnecessary re-renders
  const fileListItems = useMemo(() => {
    return fileList.map((file) => (
      <div key={file.uid} className={styles.item} style={customStyles?.fileItem}>
        <span className={styles.icon}>{getFileIcon(file)}</span>
        <span className={styles.name} title={file.name}>
          {file.name.split('.')[0]}
        </span>
        <span className={styles.extension} title={file?.type}>
          {file.type?.split('/')[1]?.toLowerCase() || 'file'}
        </span>
        <span className={styles.delete} onClick={() => handleRemove(file)} title='Delete file'>
          <DeleteOutlined />
        </span>
      </div>
    ));
  }, [fileList, getFileIcon, handleRemove, customStyles?.fileItem]);

  return (
    <div className={className} style={style}>
      {label && (
        <div className={styles.label} style={customStyles?.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </div>
      )}
      {fileList.length === 0 ? (
        <Upload.Dragger
          multiple={multiple}
          beforeUpload={handleBeforeUpload}
          fileList={fileList}
          onChange={handleUploadChange}
          accept={accept}
          className={styles.uploadDragger}
          style={customStyles?.dragger}
          listType='text'
          showUploadList={false}
        >
          <p className='ant-upload-drag-icon' style={customStyles?.icon}>
            {icon}
          </p>
          <p className='ant-upload-hint' style={customStyles?.hint}>
            {hint}
          </p>
        </Upload.Dragger>
      ) : null}

      {fileList.length > 0 && (
        <div className={styles.list} style={customStyles?.fileList}>
          {fileListItems}
        </div>
      )}
    </div>
  );
});

export default UploadComponent;
