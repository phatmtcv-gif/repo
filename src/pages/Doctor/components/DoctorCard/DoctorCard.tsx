import { Card } from 'antd';
import React from 'react';

import { Doctor as DoctorImage } from '@/assets/images';

import DoctorActionSection from './DoctorActionSection';
import styles from './DoctorCard.module.scss';
import DoctorInfo from './DoctorInfo';

interface Doctor {
  id: number;
  full_name: string;
  image?: string;
  hospital: string;
  specialty: string;
  location: string;
  time: number;
  fee: number;
  rating: number;
  reviews: number;
  distance: string;
}

const DoctorImg = ({ doctor }: { doctor: Doctor }) => {
  return (
    <div className={styles.doctorImage}>
      <img src={doctor.image || DoctorImage} alt={doctor.full_name} />
    </div>
  );
};

const DoctorCard = (props: { doctor: Doctor; isDisplayFindAddressBtn?: boolean }) => {
  const { doctor, isDisplayFindAddressBtn = false } = props;

  const renderCardContent = () => {
    if (isDisplayFindAddressBtn) {
      return (
        <div className={styles.cardContent} style={{ flexDirection: 'column' }}>
          <div className={styles.infoSection}>
            <DoctorImg doctor={doctor} />
            <DoctorInfo doctor={doctor} isDisplayFindAddressBtn={isDisplayFindAddressBtn} />
          </div>
          <DoctorActionSection doctor={doctor} isDisplayFindAddressBtn={isDisplayFindAddressBtn} />
        </div>
      );
    }

    return (
      <div className={styles.cardContent}>
        <DoctorImg doctor={doctor} />
        <DoctorInfo doctor={doctor} />
        <DoctorActionSection doctor={doctor} isDisplayFindAddressBtn={isDisplayFindAddressBtn} />
      </div>
    );
  };

  return (
    <Card key={doctor.id} className={styles.doctorCard}>
      {renderCardContent()}
    </Card>
  );
};

export default DoctorCard;
