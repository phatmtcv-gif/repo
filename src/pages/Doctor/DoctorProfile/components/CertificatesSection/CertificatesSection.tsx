import { Card } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import styles from './CertificatesSection.module.scss';

type CertificatesSectionProps = {
  certificates: {
    title: string;
    years: string;
    image?: string;
  }[];
};

const CertificatesSection = (props: CertificatesSectionProps) => {
  const { certificates } = props;
  const { formatMessage } = useIntl();
  return (
    <div className={styles.certificatesSection}>
      <h3 className={styles.sectionTitle}>{formatMessage({ id: 'doctor_certificates' })}</h3>
      <div className={styles.certificates}>
        {certificates.map((cert, index) => (
          <Card key={index} className={styles.certificateCard}>
            <div className={styles.certificateContent}>
              <img src={cert.image} alt={cert.title} className={styles.certificateImage} />
              <div className={styles.certificateInfo}>
                <h4 className={styles.certificateTitle}>{cert.title}</h4>
                <p className={styles.certificateYears}>{cert.years}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CertificatesSection;
