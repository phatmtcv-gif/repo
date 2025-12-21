import React from 'react';

import { HMC4Img, OHVNImg, chanTroiMoiImg, thanhHoaHospitalImg, thuHaImg } from '@/assets/images';
import { useGetListDoctors } from '@/hooks';
import DoctorCard from '@/pages/Doctor/components/DoctorCard/DoctorCard';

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

const DoctorSection = () => {
  const { data, isLoading } = useGetListDoctors({
    page: 1,
    limit: 3
    // Không truyền specialty_id để lấy tất cả bác sĩ, API sẽ sort theo average rating
  });

  const outstandingDoctors = data?.data?.result || [];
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
          {!isLoading && outstandingDoctors.length > 0
            ? outstandingDoctors.map((doctor) => (
                <DoctorCard
                  isDisplayActionBtn={false}
                  className={styles.outstandingDoctorCard}
                  doctorImgClassName={styles.outstandingDoctorImg}
                  key={doctor.id}
                  doctor={doctor}
                  isDisplayFindAddressBtn={true}
                  variant='compact'
                />
              ))
            : null}
        </div>
        <div className={styles.outstandingDoctorButton}>
          <p>Xem tất cả bác sĩ nổi bật →</p>
        </div>
      </section>
    </div>
  );
};

export default DoctorSection;
