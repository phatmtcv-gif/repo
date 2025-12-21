import { Card } from 'antd';
import React from 'react';

import { Doctor as DoctorImage } from '@/assets/images';
import { DoctorProfile } from '@/types/user';

import DoctorActionSection from './DoctorActionSection';
import styles from './DoctorCard.module.scss';
import DoctorInfo from './DoctorInfo';

const DoctorImg = ({ doctor, className }: { doctor: DoctorProfile; className?: string }) => {
  return (
    <div className={`${styles.doctorImage} ${className}`}>
      <img src={doctor?.avatar || DoctorImage} alt={doctor?.full_name} />
    </div>
  );
};

const DoctorCard = (props: {
  doctor: DoctorProfile;
  isDisplayFindAddressBtn?: boolean;
  isDisplayActionBtn?: boolean;
  className?: string;
  doctorImgClassName?: string;
  variant?: 'default' | 'compact';
}) => {
  const {
    doctor,
    isDisplayFindAddressBtn = false,
    isDisplayActionBtn = true,
    className,
    doctorImgClassName,
    variant = 'default'
  } = props;

  const renderCardContent = () => {
    // For compact variant, use horizontal layout even with isDisplayFindAddressBtn
    const useColumnLayout = isDisplayFindAddressBtn && variant !== 'compact';

    if (isDisplayFindAddressBtn) {
      return (
        <div className={styles.cardContent} style={{ flexDirection: useColumnLayout ? 'column' : 'row' }}>
          <div className={styles.infoSection}>
            <DoctorImg doctor={doctor} className={doctorImgClassName} />
            <DoctorInfo doctor={doctor} isDisplayFindAddressBtn={isDisplayFindAddressBtn} variant={variant} />
          </div>
          {isDisplayActionBtn && (
            <DoctorActionSection doctor={doctor} isDisplayFindAddressBtn={isDisplayFindAddressBtn} />
          )}
        </div>
      );
    }

    return (
      <div className={styles.cardContent}>
        <DoctorImg doctor={doctor} className={doctorImgClassName} />
        <DoctorInfo doctor={doctor} variant={variant} />
        {isDisplayActionBtn && (
          <DoctorActionSection doctor={doctor} isDisplayFindAddressBtn={isDisplayFindAddressBtn} />
        )}
      </div>
    );
  };

  return (
    <Card
      key={doctor.id}
      className={`${styles.doctorCard} ${variant === 'compact' ? styles.compact : ''} ${className}`}
    >
      {renderCardContent()}
    </Card>
  );
};

export default DoctorCard;
