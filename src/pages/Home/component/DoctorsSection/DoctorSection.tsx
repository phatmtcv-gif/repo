import React from 'react';

import { HMC4Img, OHVNImg, chanTroiMoiImg, thanhHoaHospitalImg, thuHaImg } from '@/assets/images';
import DoctorCard from '@/pages/Doctor/components/DoctorCard/DoctorCard';
import { DoctorProfile } from '@/types/user';

import styles from './DoctorSection.module.scss';

const leadingMedicalFacilityData = [
  {
    id: 1,
    name: 'Phòng khám đa khoa A',
    image: chanTroiMoiImg
  },
  {
    id: 2,
    name: 'Phòng khám đa khoa B',
    image: thanhHoaHospitalImg
  },
  {
    id: 3,
    name: 'Phòng khám đa khoa A',
    image: thuHaImg
  },
  {
    id: 4,
    name: 'Phòng khám đa khoa B',
    image: OHVNImg
  },
  {
    id: 5,
    name: 'Phòng khám đa khoa A',
    image: chanTroiMoiImg
  },
  {
    id: 6,
    name: 'Phòng khám đa khoa B',
    image: HMC4Img
  }
];

const outstandingDoctorData = [
  {
    id: 2066,
    full_name: 'BS. Trung',
    phone_last4: '9499',
    avatar: '',
    hospital: '',
    address_hospital: '',
    specialty_id: 1,
    specialty_name: 'Nội Tim mạch - Tổng quát',
    specialty: [],
    education: [],
    is_verified: true,
    certificate: ['https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1763559259_chung-chi-y-khoa.png'],
    other_certificate: ['https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1763559336_chung-chi-y-khoa.png'],
    created_at: '2025-11-19T13:11:20Z',
    updated_at: '2025-12-09T14:55:27Z',
    time: 2,
    rating: 0,
    reviews: 0,
    price: 300000,
    address_clinic: 'quận 7',
    clinic_id: 17
  },

  {
    id: 2067,
    full_name: 'BS. Trung',
    phone_last4: '9499',
    avatar: '',
    hospital: '',
    address_hospital: '',
    specialty_id: 1,
    specialty_name: 'Nội Tim mạch - Tổng quát',
    specialty: [],
    education: [],
    is_verified: true,
    certificate: ['https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1763559259_chung-chi-y-khoa.png'],
    other_certificate: ['https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1763559336_chung-chi-y-khoa.png'],
    created_at: '2025-11-19T13:11:20Z',
    updated_at: '2025-12-09T14:55:27Z',
    time: 2,
    rating: 0,
    reviews: 0,
    price: 300000,
    address_clinic: 'quận 7',
    clinic_id: 17
  },
  {
    id: 2068,
    full_name: 'BS. Trung',
    phone_last4: '9499',
    avatar: '',
    hospital: '',
    address_hospital: '',
    specialty_id: 1,
    specialty_name: 'Nội Tim mạch - Tổng quát',
    specialty: [],
    education: [],
    is_verified: true,
    certificate: ['https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1763559259_chung-chi-y-khoa.png'],
    other_certificate: ['https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1763559336_chung-chi-y-khoa.png'],
    created_at: '2025-11-19T13:11:20Z',
    updated_at: '2025-12-09T14:55:27Z',
    time: 2,
    rating: 0,
    reviews: 0,
    price: 300000,
    address_clinic: 'quận 7',
    clinic_id: 17
  }
];

const DoctorSection = () => {
  return (
    <div className={styles.doctorSection}>
      <section className={styles.LeadingMedicalFacilitySection}>
        <h4>Cơ sở y tế hàng đầu</h4>
        <div className={styles.leadingMedicalFacilityGrid}>
          {leadingMedicalFacilityData.map((item) => (
            <div key={item.id} className={styles.leadingMedicalFacilityCard}>
              <div className={styles.leadingMedicalFacilityImg}>
                <img src={item.image} alt={item.name} />
              </div>
              <h5>{item.name}</h5>
            </div>
          ))}
        </div>
        <div className={styles.leadingMedicalFacilityButton}>
          <p>Xem tất cả cơ sở y tế →</p>
        </div>
      </section>
      <section className={styles.OutstandingDoctorSection}>
        <h4>Bác sĩ nổi bật</h4>
        <div className={styles.outstandingDoctorGrid}>
          {outstandingDoctorData.map((item) => (
            <DoctorCard
              isDisplayActionBtn={false}
              className={styles.outstandingDoctorCard}
              doctorImgClassName={styles.outstandingDoctorImg}
              key={item.id}
              doctor={item as unknown as DoctorProfile}
              isDisplayFindAddressBtn={true}
              variant='compact'
            />
          ))}
        </div>
        <div className={styles.outstandingDoctorButton}>
          <p>Xem tất cả bác sĩ nổi bật →</p>
        </div>
      </section>
    </div>
  );
};

export default DoctorSection;
