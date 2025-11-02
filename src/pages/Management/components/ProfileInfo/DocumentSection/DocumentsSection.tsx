import { Button, Tag, Upload } from 'antd';
import { useState } from 'react';

import { DeleteOutlined, FileImageOutlined, FilePdfOutlined } from '@ant-design/icons';

import styles from './DocumentsSection.module.scss';

interface FileItem {
  id: string;
  name: string;
  type: 'pdf' | 'image';
  verified: boolean;
}

export default function DocumentsSection() {
  const [businessLicense, setBusinessLicense] = useState<FileItem | null>(null);
  const [certifications, setCertifications] = useState<FileItem[]>([
    {
      id: '1',
      name: 'Chung-chi-du-giay-phep-lam-nghe.jpg',
      type: 'image',
      verified: true
    },
    {
      id: '2',
      name: 'Chung-chi-du-giay-phep-lam-nghe.jpg',
      type: 'image',
      verified: true
    }
  ]);
  const [distributionCert, setDistributionCert] = useState<FileItem | null>(null);
  const [goodsPractice, setGoodsPractice] = useState<FileItem[]>([
    {
      id: '1',
      name: 'Chung-chi-du-giay-phep-lam-nghe.jpg',
      type: 'image',
      verified: true
    }
  ]);

  const getFileIcon = (type: 'pdf' | 'image') => {
    return type === 'pdf' ? (
      <FilePdfOutlined className={styles.iconPdf} />
    ) : (
      <FileImageOutlined className={styles.iconImage} />
    );
  };

  const FileRow = ({ file, onDelete }: { file: FileItem; onDelete: () => void }) => (
    <div className={styles.fileRow}>
      <div className={styles.fileInfo}>
        {getFileIcon(file.type)}
        <span className={styles.fileName}>{file.name}</span>
      </div>
      <div className={styles.fileActions}>
        {file.verified && <Tag color='green'>Đã xác thực</Tag>}
        <Button type='text' danger size='small' icon={<DeleteOutlined />} onClick={onDelete} />
      </div>
    </div>
  );

  return (
    <div className={styles.section}>
      <h3 className={styles.title}>Giấy phép</h3>

      {/* Business License */}
      <div className={styles.documentGroup}>
        <label className={styles.label}>Giấy phép Kinh doanh *</label>
        <div className={styles.uploadArea}>
          <Upload.Dragger maxCount={1} accept='.pdf' className={styles.uploader}>
            <p>Kéo thả file hoặc click để chọn</p>
            <p className={styles.hint}>Chỉ nhận file PDF</p>
          </Upload.Dragger>
        </div>
        {businessLicense && <FileRow file={businessLicense} onDelete={() => setBusinessLicense(null)} />}
      </div>

      {/* Certifications */}
      <div className={styles.documentGroup}>
        <label className={styles.label}>Giấy chứng nhận đủ điều kiện hành nghề được *</label>
        <div className={styles.uploadArea}>
          <Upload.Dragger maxCount={5} accept='.jpg,.png,.jpeg' className={styles.uploader}>
            <p>Kéo thả file hoặc click để chọn</p>
            <p className={styles.hint}>Hỗ trợ JPG, PNG</p>
          </Upload.Dragger>
        </div>
        <div className={styles.fileList}>
          {certifications.map((file) => (
            <FileRow
              key={file.id}
              file={file}
              onDelete={() => setCertifications(certifications.filter((f) => f.id !== file.id))}
            />
          ))}
        </div>
      </div>

      {/* Distribution Certificate */}
      <div className={styles.documentGroup}>
        <label className={styles.label}>Giấy chứng nhận phân phối thuốc *</label>
        <div className={styles.uploadArea}>
          <Upload.Dragger maxCount={1} accept='.pdf' className={styles.uploader}>
            <p>Kéo thả file hoặc click để chọn</p>
            <p className={styles.hint}>Chỉ nhận file PDF</p>
          </Upload.Dragger>
        </div>
        {distributionCert && <FileRow file={distributionCert} onDelete={() => setDistributionCert(null)} />}
      </div>

      {/* Good Practice Certificate */}
      <div className={styles.documentGroup}>
        <label className={styles.label}>Giấy chứng nhận thuốc tốt *</label>
        <div className={styles.uploadArea}>
          <Upload.Dragger maxCount={5} accept='.jpg,.png,.jpeg' className={styles.uploader}>
            <p>Kéo thả file hoặc click để chọn</p>
            <p className={styles.hint}>Hỗ trợ JPG, PNG</p>
          </Upload.Dragger>
        </div>
        <div className={styles.fileList}>
          {goodsPractice.map((file) => (
            <FileRow
              key={file.id}
              file={file}
              onDelete={() => setGoodsPractice(goodsPractice.filter((f) => f.id !== file.id))}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
