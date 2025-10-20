import { Upload, UploadFile, message } from 'antd';
import React from 'react';

import { CloudUploadOutlined, DeleteOutlined, FileTextOutlined } from '@ant-design/icons';

import styles from './Upload.module.scss';

export interface UploadProps {
  /** File list state */
  fileList: UploadFile[];
  /** Callback when file list changes */
  onChange: (fileList: UploadFile[]) => void;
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
  /** Maximum file size in bytes */
  maxSize?: number;
  /** Accepted file types for validation */
  acceptedTypes?: string[];
  /** Custom error messages */
  errorMessages?: {
    invalidType?: string;
    tooLarge?: string;
  };
}

const DEFAULT_ERROR_MESSAGES = {
  invalidType: 'Định dạng tệp không được hỗ trợ',
  tooLarge: 'Dung lượng tệp vượt quá giới hạn cho phép'
};

const DEFAULT_ACCEPTED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const DEFAULT_MAX_SIZE = 10 * 1024 * 1024; // 10MB

export function UploadComponent({
  fileList,
  onChange,
  multiple = false,
  accept = '.pdf,.jpg,.jpeg,.png',
  label,

  hint = 'Upload file',
  required = false,
  icon = <CloudUploadOutlined style={{ fontSize: '24px', color: '#212B36' }} />,
  className,
  style,
  customStyles,
  beforeUpload,
  maxSize = DEFAULT_MAX_SIZE,
  acceptedTypes = DEFAULT_ACCEPTED_TYPES,
  errorMessages = DEFAULT_ERROR_MESSAGES
}: UploadProps): React.ReactElement {
  const defaultBeforeUpload = (file: File) => {
    // Check file type
    if (!acceptedTypes.includes(file.type)) {
      message.error(errorMessages.invalidType);
      return Upload.LIST_IGNORE;
    }

    // Check file size
    if (file.size > maxSize) {
      const sizeInMB = Math.round(maxSize / (1024 * 1024));
      message.error(`${errorMessages.tooLarge} (${sizeInMB}MB)`);
      return Upload.LIST_IGNORE;
    }

    return true;
  };

  const handleBeforeUpload = beforeUpload || defaultBeforeUpload;

  const handleRemove = (file: UploadFile) => {
    const newFileList = fileList.filter((item) => item.uid !== file.uid);
    onChange(newFileList);
  };

  const getFileIcon = (file: UploadFile) => {
    if (file.type?.includes('pdf')) {
      return <FileTextOutlined style={{ color: '#ef4444', fontSize: '16px' }} />;
    }
    if (file.type?.includes('image')) {
      return <FileTextOutlined style={{ color: '#10b981', fontSize: '16px' }} />;
    }
    return <FileTextOutlined style={{ color: '#10b981', fontSize: '16px' }} />;
  };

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
          onChange={({ fileList: newFileList }) => onChange(newFileList)}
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
          {fileList.map((file) => (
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
          ))}
        </div>
      )}
    </div>
  );
}

export default UploadComponent;
