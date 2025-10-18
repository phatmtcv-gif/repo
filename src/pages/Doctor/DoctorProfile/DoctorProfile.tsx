import { Avatar, Button, Card, Rate } from 'antd';

import { Certificate, Doctor } from '@/assets/images';

import {
  CalendarOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  MedicineBoxOutlined,
  SearchOutlined
} from '@ant-design/icons';

import styles from './DoctorProfile.module.scss';
import MakeAppointmentModal from './components/MakeAppointmentModal';

const DoctorProfile = () => {
  const doctorData = {
    name: 'PGS.TS - Nguyễn Thanh Tuyên',
    hospital: 'Bệnh Viện Đại Học Y Dược TP.HCM',
    specialty: 'Da liễu',
    location: 'P.13, Q.Bình Thạnh',
    consultationTime: '2 giờ',
    price: '500.000 đ/giờ',
    rating: 4,
    totalReviews: 28,
    distance: '<0.5 km',
    image: Doctor
  };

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

  return (
    <>
      <h1 className={styles.title}>Thông tin Bác sĩ</h1>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <Card className={styles.doctorCard}>
            <div className={styles.doctorHeader}>
              <Avatar src={doctorData.image} size={150} className={styles.avatar} />
              <div className={styles.doctorInfo}>
                <h2 className={styles.doctorName}>{doctorData.name}</h2>
                <div className={styles.hospital}>
                  <EnvironmentOutlined />
                  <span>{doctorData.hospital}</span>
                </div>
              </div>
            </div>

            <div className={styles.details}>
              <div className={styles.detailRow}>
                <MedicineBoxOutlined />
                <span className={styles.label}>Chuyên khoa</span>
                <span className={styles.value}>{doctorData.specialty}</span>
              </div>
              <div className={styles.detailRow}>
                <EnvironmentOutlined />
                <span className={styles.label}>Địa chỉ</span>
                <span className={styles.value}>{doctorData.location}</span>
              </div>
              <div className={styles.detailRow}>
                <ClockCircleOutlined />
                <span className={styles.label}>Thời gian khám</span>
                <span className={styles.value}>{doctorData.consultationTime}</span>
              </div>
              <div className={styles.detailRow}>
                <CalendarOutlined />
                <span className={styles.label}>Phí khám tham khảo</span>
                <span className={styles.value}>{doctorData.price}</span>
              </div>
            </div>

            <div className={styles.rating}>
              <span className={styles.reviewCount}>{doctorData.totalReviews} Đánh giá</span>
              <Rate disabled defaultValue={doctorData.rating} />
            </div>

            <div className={styles.distance}>Cách bạn {doctorData.distance}</div>

            <Button type='primary' size='large' block className={styles.bookButton}>
              <CalendarOutlined />
              Đặt lịch khám
            </Button>

            <Button size='large' block className={styles.searchButton}>
              <SearchOutlined />
              Tìm địa chỉ Bác sĩ
            </Button>
          </Card>

          <div className={styles.reviewsSection}>
            <h3 className={styles.sectionTitle}>Đánh giá của người dùng</h3>
            <div className={styles.overallRating}>
              <div className={styles.ratingScore}>
                <span className={styles.score}>4/5</span>
                <Rate disabled defaultValue={4} />
              </div>
              <span className={styles.totalReviews}>16 đánh giá</span>
            </div>

            {reviews.map((review, index) => (
              <Card key={index} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <span className={styles.reviewerName}>{review.name}</span>
                  <span className={styles.reviewDate}>{review.date}</span>
                </div>
                <p className={styles.reviewComment}>{review.comment}</p>
                <Rate disabled defaultValue={review.rating} className={styles.reviewRating} />
              </Card>
            ))}
          </div>
        </div>

        <div className={styles.rightSection}>
          <div className={styles.educationSection}>
            <h3 className={styles.sectionTitle}>
              <span className={styles.icon}>🎓</span>
              Trình độ học vấn
            </h3>
            <div className={styles.timeline}>
              {education.map((edu, index) => (
                <div key={index} className={styles.timelineItem}>
                  <div className={styles.timelineDot}>🎓</div>
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineHeader}>
                      <h4 className={styles.schoolName}>{edu.school}</h4>
                      <span className={styles.years}>{edu.years}</span>
                    </div>
                    <p className={styles.degree}>{edu.degree}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.certificatesSection}>
            <h3 className={styles.sectionTitle}>Bằng cấp/chứng chỉ</h3>
            <div className={styles.certificates}>
              {certificates.map((cert, index) => (
                <Card key={index} className={styles.certificateCard}>
                  <div className={styles.certificateContent}>
                    <img src={cert.image || '/placeholder.svg'} alt={cert.title} className={styles.certificateImage} />
                    <div className={styles.certificateInfo}>
                      <h4 className={styles.certificateTitle}>{cert.title}</h4>
                      <p className={styles.certificateYears}>{cert.years}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      <MakeAppointmentModal />
    </>
  );
};

export default DoctorProfile;
