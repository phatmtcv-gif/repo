import { Card, Modal } from 'antd';
import React, { useState, useCallback } from 'react';
import { useIntl } from 'react-intl';

import styles from './CertificatesSection.module.scss';

type CertificatesSectionProps = {
  certificates?: string[];
};

const getFileNameFromUrl = (url: string) => {
  try {
    const { pathname } = new URL(url);
    const rawFileName = decodeURIComponent(pathname.split('/').pop() || '');

    // Remove query/hash if any
    const noQuery = rawFileName.split('?')[0].split('#')[0];

    // Remove file extension
    const baseName = noQuery.replace(/\.[^/.]+$/, '');

    // Remove leading numeric/timestamp segments like "123_" or "1761461583_"
    const parts = baseName.split('_');
    let firstNonNumericIndex = 0;
    while (firstNonNumericIndex < parts.length && /^\d+$/.test(parts[firstNonNumericIndex])) {
      firstNonNumericIndex += 1;
    }

    const remainingParts = parts.slice(firstNonNumericIndex);
    const cleanedName = remainingParts.length ? remainingParts.join('_') : baseName;

    return cleanedName;
  } catch {
    return url;
  }
};

const isPdfUrl = (url: string): boolean => {
  try {
    const { pathname } = new URL(url);
    return pathname.toLowerCase().endsWith('.pdf');
  } catch {
    return url.toLowerCase().endsWith('.pdf');
  }
};

const CertificatesSection = ({ certificates = [] }: CertificatesSectionProps) => {
  const { formatMessage } = useIntl();
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [previewTitle, setPreviewTitle] = useState<string>('');
  const [isPdf, setIsPdf] = useState(false);

  const handlePreview = useCallback((url: string, title: string) => {
    setPreviewUrl(url);
    setPreviewTitle(title);
    setIsPdf(isPdfUrl(url));
    setPreviewVisible(true);
  }, []);

  const handleClosePreview = useCallback(() => {
    setPreviewVisible(false);
    setPreviewUrl('');
    setPreviewTitle('');
  }, []);

  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    return false;
  }, []);

  if (!certificates.length) return null;

  return (
    <div className={styles.certificatesSection}>
      <h3 className={styles.sectionTitle}>{formatMessage({ id: 'doctor_certificates' })}</h3>
      <div className={styles.certificates}>
        {certificates.map((url, index) => {
          const title = getFileNameFromUrl(url);
          const isPdfFile = isPdfUrl(url);

          return (
            <Card key={index} className={styles.certificateCard} hoverable onClick={() => handlePreview(url, title)}>
              <div className={styles.certificateContent}>
                {isPdfFile ? (
                  <div className={styles.pdfThumbnail}>
                    <span className={styles.pdfIcon}>PDF</span>
                  </div>
                ) : (
                  <img src={url} alt={title} className={styles.certificateImage} />
                )}
                <div className={styles.certificateInfo}>
                  <h4 className={styles.certificateTitle}>{title}</h4>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        open={previewVisible}
        title={previewTitle}
        footer={null}
        onCancel={handleClosePreview}
        width={isPdf ? 900 : 800}
        centered
        className={styles.previewModal}
        destroyOnHidden
      >
        <div className={styles.previewContainer} onContextMenu={handleContextMenu}>
          {isPdf ? (
            <iframe
              src={`${previewUrl}#toolbar=0&navpanes=0&scrollbar=1`}
              className={styles.pdfViewer}
              title={previewTitle}
            />
          ) : (
            <div className={styles.imageWrapper}>
              <img
                src={previewUrl}
                alt={previewTitle}
                className={styles.previewImage}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
              />
              <div className={styles.imageOverlay} />
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default CertificatesSection;
