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

const reviews = [
  {
    name: 'Bệnh nhân - Nguyễn Thanh Tùng',
    date: '8/2025',
    rating: 4,
    comment:
      'Bác sĩ rất tận tâm, lắng nghe kỹ triệu chứng của tôi và giải thích rõ ràng từng bước điều trị. Tôi cảm thấy yên tâm hơn sau buổi tư vấn. Thời gian phản hồi nhanh, không phải chờ lâu.'
  },
  {
    name: 'Công ty TNHH TI KI',
    date: '8/2025',
    rating: 4,
    comment:
      'Bác sĩ nhiệt tình và giải thích dễ hiểu. Tuy nhiên lúc kết nối video hơi giật một chút, mong hệ thống cải thiện để trải nghiệm được mượt hơn.'
  },
  {
    name: 'Công ty TNHH TI KI',
    date: '8/2025',
    rating: 4,
    comment:
      'Bác sĩ nhiệt tình và giải thích dễ hiểu. Tuy nhiên lúc kết nối video hơi giật một chút, mong hệ thống cải thiện để trải nghiệm được mượt hơn.'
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

          <ReviewsSection reviews={reviews} />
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
