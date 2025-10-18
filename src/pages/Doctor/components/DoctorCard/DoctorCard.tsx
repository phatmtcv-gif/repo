import { Card, Rate } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { IconBankNote, IconBriefcase, IconClock, IconHospital, IconMarkerPin01 } from '@/assets/Icons';
import { Button, Tag } from '@/components/ui';
import { ROUTES } from '@/utils';

import styles from './DoctorCard.module.scss';

interface Doctor {
  id: number;
  name: string;
  image: string;
  hospital: string;
  degree: string;
  location: string;
  time: string;
  fee: string;
  rating: number;
  reviews: number;
  distance: string;
}

const DoctorCard = (props: { doctor: Doctor }) => {
  const { doctor } = props;
  const navigate = useNavigate();
  const { formatMessage } = useIntl();

  const handleChoseDoctor = (doctorId: number) => {
    const path = ROUTES.DOCTOR_PROFILE.replace(':id', doctorId.toString());
    navigate(path);
  };

  return (
    <Card key={doctor.id} className={styles.doctorCard}>
      <div className={styles.cardContent}>
        <div className={styles.doctorImage}>
          <img src={doctor.image} alt={doctor.name} />
        </div>

        <div className={styles.doctorInfo}>
          <h3 className={styles.doctorName}>{doctor.name}</h3>

          <Tag className={styles.hospitalBadge}>
            <IconHospital />
            <span>{doctor.hospital}</span>
          </Tag>

          <div className={styles.detailsGrid}>
            <div className={styles.detailRow}>
              <div className={styles.detailItem}>
                <IconBriefcase />
                <span className={styles.detailItemTitle}>{formatMessage({ id: 'doctor_specialization' })}</span>
              </div>
              <span className={styles.value}>{doctor.degree}</span>
            </div>

            <div className={styles.detailRow}>
              <div className={styles.detailItem}>
                <IconMarkerPin01 color='secondary' />
                <span className={styles.detailItemTitle}>{formatMessage({ id: 'doctor_location' })}</span>
              </div>
              <span className={styles.value}>{doctor.location}</span>
            </div>

            <div className={styles.detailRow}>
              <div className={styles.detailItem}>
                <IconClock />
                <span className={styles.detailItemTitle}>{formatMessage({ id: 'doctor_time' })}</span>
              </div>
              <span className={styles.value}>{doctor.time}</span>
            </div>

            <div className={styles.detailRow}>
              <div className={styles.detailItem}>
                <IconBankNote />
                <span className={styles.detailItemTitle}>{formatMessage({ id: 'doctor_fee' })}</span>
              </div>
              <span className={styles.value}>{doctor.fee}</span>
            </div>

            <div className={styles.rating}>
              <Rate disabled defaultValue={doctor.rating} />
              <span className={styles.reviewCount}>({doctor.reviews})</span>
            </div>
          </div>
        </div>

        <div className={styles.actionSection}>
          <div className={styles.distance}>Cách bạn {doctor.distance}</div>
          <Button variant='filled' className={styles.selectButton} onClick={() => handleChoseDoctor(doctor.id)}>
            {formatMessage({ id: 'select_doctor_button' })}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default DoctorCard;
