import { Card } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { Certificate } from '@/assets/images';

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

const CertificatesSection = ({ certificates = [] }: CertificatesSectionProps) => {
  const { formatMessage } = useIntl();

  if (!certificates.length) return null;

  return (
    <div className={styles.certificatesSection}>
      <h3 className={styles.sectionTitle}>{formatMessage({ id: 'doctor_certificates' })}</h3>
      <div className={styles.certificates}>
        {certificates.map((url, index) => {
          const title = getFileNameFromUrl(url);

          return (
            <Card key={index} className={styles.certificateCard} hoverable onClick={() => window.open(url, '_blank')}>
              <div className={styles.certificateContent}>
                <img src={Certificate} alt={title} className={styles.certificateImage} />
                <div className={styles.certificateInfo}>
                  <h4 className={styles.certificateTitle}>{title}</h4>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default CertificatesSection;
