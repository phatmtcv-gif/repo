import React from 'react';
import { useIntl } from 'react-intl';

import { IconBankNote, IconBriefcase, IconHospital, IconMarkerPin01 } from '@/assets/Icons';
import { Rate, Tag } from '@/components/ui';
import { DoctorProfile } from '@/types/user';

import styles from './DoctorInfo.module.scss';

type DoctorInfoProps = {
  doctor: DoctorProfile;
  className?: string;
  isDisplayFindAddressBtn?: boolean;
  variant?: 'default' | 'compact';
};

const DoctorInfo = (props: DoctorInfoProps) => {
  const { doctor, className, isDisplayFindAddressBtn, variant = 'default' } = props;
  const { formatMessage, formatNumber } = useIntl();

  const showRating = variant === 'compact' || !isDisplayFindAddressBtn;

  return (
    <div className={`${styles.doctorInfo} ${variant === 'compact' ? styles.compact : ''} ${className}`}>
      <h3 className={styles.doctorName}>{doctor.full_name}</h3>

      <Tag className={`${styles.hospitalBadge} ${variant === 'compact' ? styles.hospitalBadgeCompact : ''}`}>
        <IconHospital />
        <span>{doctor.hospital || 'Bệnh Viện Đại Học Y Dược TP.HCM'}</span>
      </Tag>

      <div
        className={styles.detailsGrid}
        style={{ paddingLeft: isDisplayFindAddressBtn && variant !== 'compact' ? '20px' : '' }}
      >
        <div className={styles.detailRow}>
          <div className={styles.detailItem}>
            <IconBriefcase />
            <span className={styles.detailItemTitle}>{formatMessage({ id: 'doctor_specialization' })}</span>
          </div>
          <span className={styles.value}>
            {doctor?.specialty && doctor.specialty?.length > 0
              ? Array.from(new Set(doctor?.specialty?.map((s) => s?.specialty_name).filter(Boolean))).join(', ')
              : doctor.specialty_name || ''}
          </span>
        </div>

        <div className={styles.detailRow}>
          <div className={styles.detailItem}>
            <IconMarkerPin01 color='secondary' />
            <span className={styles.detailItemTitle}>{formatMessage({ id: 'doctor_location' })}</span>
          </div>
          <span className={styles.value}>{doctor.address_clinic}</span>
        </div>

        {/* <div className={styles.detailRow}>
          <div className={styles.detailItem}>
            <IconClock />
            <span className={styles.detailItemTitle}>{formatMessage({ id: 'doctor_time' })}</span>
          </div>
          <span className={styles.value}>{doctor.time} giờ</span>
        </div> */}

        {!isDisplayFindAddressBtn && (
          <div className={styles.detailRow}>
            <div className={styles.detailItem}>
              <IconBankNote />
              <span className={styles.detailItemTitle}>{formatMessage({ id: 'doctor_fee' })}</span>
            </div>
            <span className={styles.value}>{formatNumber(doctor.price || 0)} đ/lần</span>
          </div>
        )}

        {showRating && (
          <div className={styles.rating}>
            <Rate disabled defaultValue={doctor.rating || 0} />
            <span className={styles.reviewCount}>({doctor.reviews || 0})</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorInfo;
