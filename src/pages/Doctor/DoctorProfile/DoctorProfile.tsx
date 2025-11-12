import { useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';

import { Certificate } from '@/assets/images';
import { useGetModalAtom } from '@/atoms';
import { useGetDoctorById } from '@/hooks';
import { MODAL_TYPES } from '@/utils';

import { DoctorCard } from '../components';
import styles from './DoctorProfile.module.scss';
import CertificatesSection from './components/CertificatesSection/CertificatesSection';
import EducationSection from './components/EducationSection/EducationSection';
import MakeAppointmentModal from './components/MakeAppointmentModal';
import ReviewsSection from './components/ReviewsSection/ReviewsSection';

const education = [
  {
    school: 'Đại học Y Dược TP. Hồ Chí Minh',
    degree: 'Bằng cấp: Bác sĩ Da khoa',
    years: '2005 - 2011'
  },
  {
    school: 'Bệnh viện Chợ Rẫy - Chương trình Bác sĩ Nội trú',
    degree: 'Chuyên ngành: Nội khoa tổng quát',
    years: '2011 - 2014'
  },
  {
    school: 'Đại học Y Hà Nội - Sau đại học',
    degree: 'Văn bằng: Thạc sĩ Y học, chuyên ngành Di ứng - Miễn dịch lâm sàng',
    years: '2014 - 2016'
  },
  {
    school: 'Đại học Y Dược TP. Hồ Chí Minh',
    degree: 'Bác sĩ Chuyên khoa I (CKI) - Da liễu',
    years: '2016 - 2018'
  }
];

const certificates = [
  {
    title: 'Certificate MBA tại Stanford University',
    years: '2012-2014',
    image: Certificate
  },
  {
    title: 'Certificate MBA tại Stanford University',
    years: '2012-2014',
    image: Certificate
  },
  {
    title: 'Certificate MBA tại Stanford University',
    years: '2012-2014',
    image: Certificate
  }
];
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
          <EducationSection education={education} />
          <CertificatesSection certificates={certificates} />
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
