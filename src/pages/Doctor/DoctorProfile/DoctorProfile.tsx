import { useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';

import { useGetModalAtom } from '@/atoms';
import { useGetDoctorById } from '@/hooks';
import { MODAL_TYPES } from '@/utils';

import { DoctorCard } from '../components';
import styles from './DoctorProfile.module.scss';
import CertificatesSection from './components/CertificatesSection/CertificatesSection';
import EducationSection from './components/EducationSection/EducationSection';
import MakeAppointmentModal from './components/MakeAppointmentModal';
import ReviewsSection from './components/ReviewsSection/ReviewsSection';

const DoctorProfile = () => {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const { id } = useParams<{ id: string }>();

  const { data } = useGetDoctorById(Number(id) || null);

  return (
    <>
      <h1 className={styles.title}>{formatMessage({ id: 'doctor_profile_title' })}</h1>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          {data?.data && <DoctorCard doctor={data?.data} isDisplayFindAddressBtn={true} />}

          <ReviewsSection
            rating={data?.data?.rating || 0}
            totalReviews={data?.data?.reviews || 0}
            doctorId={Number(id) || 0}
          />
        </div>

        <div className={styles.rightSection}>
          <EducationSection education={data?.data?.education} />
          <CertificatesSection
            certificates={[...(data?.data?.certificate || []), ...(data?.data?.other_certificate || [])]}
          />
        </div>
      </div>
      <MakeAppointmentModal
        doctorId={Number(id)}
        fee={data?.data?.price}
        clinic_id={data?.data?.clinic_id}
        open={isVisibleModal === MODAL_TYPES.MAKE_APPOINTMENT_MODAL}
        onClose={closeModal}
        doctorName={data?.data?.full_name}
      />
    </>
  );
};

export default DoctorProfile;
