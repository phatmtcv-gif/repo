import { Button, Card, Dropdown, Input, Rate } from 'antd';
import type { MenuProps } from 'antd';
import { useState } from 'react';

import { Doctor as DoctorImg } from '@/assets/images';

import {
  ArrowLeftOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  EnvironmentOutlined,
  FilterOutlined,
  MedicineBoxOutlined
} from '@ant-design/icons';

import styles from './ListDoctors.module.scss';

interface Doctor {
  id: number;
  name: string;
  title: string;
  hospital: string;
  specialty: string;
  degree: string;
  location: string;
  time: string;
  fee: string;
  rating: number;
  reviews: number;
  distance: string;
  image: string;
}

const mockDoctors: Doctor[] = [
  {
    id: 1,
    name: 'PGS.TS - Nguyễn Thanh Tuyên',
    title: 'Tiêu hoá',
    hospital: 'Làm việc tại Bệnh Viện Đại Học Y Dược TP.HCM',
    specialty: 'Chuyên khoa',
    degree: 'Tiêu hoá',
    location: 'P.13, Q.Bình Thạnh',
    time: '2 giờ',
    fee: '500.000 đ/lần',
    rating: 4,
    reviews: 15,
    distance: '<0.5 km',
    image: DoctorImg
  },
  {
    id: 2,
    name: 'PGS.TS - Trần Thị Mỹ Linh',
    title: 'Thần kinh',
    hospital: 'Làm việc tại Bệnh Viện Đa khoa Thống Nhất',
    specialty: 'Chuyên khoa',
    degree: 'Thần kinh',
    location: 'P.13, Q.Bình Thạnh',
    time: '5 giờ',
    fee: '500.000 đ/lần',
    rating: 4,
    reviews: 15,
    distance: '1.5 km',
    image: DoctorImg
  },
  {
    id: 3,
    name: 'PGS.TS - Nguyễn Thị Thanh Tuyên',
    title: 'Nội tiết tố Nữ',
    hospital: 'Làm việc tại Bệnh Viện Đại Học Y Dược TP.HCM',
    specialty: 'Chuyên khoa',
    degree: 'Nội tiết tố Nữ',
    location: 'P.13, Q.Bình Thạnh',
    time: '2 giờ',
    fee: '500.000 đ/lần',
    rating: 4,
    reviews: 15,
    distance: '2.5 km',
    image: DoctorImg
  },
  {
    id: 4,
    name: 'PGS.TS - Trần Đức Trung',
    title: 'Răng hàm mặt',
    hospital: 'Làm việc tại Bệnh Viện Đại Học Y Dược TP.HCM',
    specialty: 'Chuyên khoa',
    degree: 'Răng hàm mặt',
    location: 'P.13, Q.Bình Thạnh',
    time: '2 giờ',
    fee: '500.000 đ/lần',
    rating: 4,
    reviews: 15,
    distance: '5 km',
    image: DoctorImg
  }
];

const distanceOptions = [
  { key: '0.5', label: '<0.5 km', value: 0.5 },
  { key: '1', label: '<1 km', value: 1 },
  { key: '1.5', label: '<1.5 km', value: 1.5 },
  { key: '2', label: '<2 km', value: 2 },
  { key: '2.5', label: '<2.5 km', value: 2.5 },
  { key: '3', label: '<3 km', value: 3 },
  { key: '4', label: '<4 km', value: 4 }
];

export default function DoctorList() {
  const [selectedDistance, setSelectedDistance] = useState('<0.5 km');

  const menuItems: MenuProps['items'] = distanceOptions.map((option) => ({
    key: option.key,
    label: option.label,
    onClick: () => setSelectedDistance(option.label)
  }));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button type='text' icon={<ArrowLeftOutlined />} className={styles.backButton}>
          Quay lại
        </Button>
        <h1 className={styles.title}>Danh sách Bác sĩ</h1>
      </div>

      <div className={styles.searchSection}>
        <div className={styles.infoBox}>
          Hãy nhập địa chỉ nhà thuốc để chúng tôi có thể cung cấp thông tin bác sĩ gần nhất cho bạn
        </div>

        <div className={styles.searchBar}>
          <Input placeholder='Nhập địa chỉ của bạn' className={styles.searchInput} />
          <Dropdown menu={{ items: menuItems }} trigger={['click']} placement='bottomRight'>
            <Button icon={<FilterOutlined />} className={styles.filterButton}>
              {selectedDistance}
            </Button>
          </Dropdown>
        </div>
      </div>

      <div className={styles.doctorList}>
        {mockDoctors.map((doctor) => (
          <Card key={doctor.id} className={styles.doctorCard}>
            <div className={styles.cardContent}>
              <div className={styles.doctorImage}>
                <img src={doctor.image || '/placeholder.svg'} alt={doctor.name} />
              </div>

              <div className={styles.doctorInfo}>
                <h3 className={styles.doctorName}>{doctor.name}</h3>

                <div className={styles.hospitalBadge}>
                  <EnvironmentOutlined />
                  <span>{doctor.hospital}</span>
                </div>

                <div className={styles.detailsGrid}>
                  <div className={styles.detailRow}>
                    <div className={styles.detailItem}>
                      <MedicineBoxOutlined className={styles.icon} />
                      <span className={styles.label}>Chuyên khoa</span>
                    </div>
                    <span className={styles.value}>{doctor.degree}</span>
                  </div>

                  <div className={styles.detailRow}>
                    <div className={styles.detailItem}>
                      <EnvironmentOutlined className={styles.icon} />
                      <span className={styles.label}>Địa chỉ</span>
                    </div>
                    <span className={styles.value}>{doctor.location}</span>
                  </div>

                  <div className={styles.detailRow}>
                    <div className={styles.detailItem}>
                      <ClockCircleOutlined className={styles.icon} />
                      <span className={styles.label}>Thời gian khám</span>
                    </div>
                    <span className={styles.value}>{doctor.time}</span>
                  </div>

                  <div className={styles.detailRow}>
                    <div className={styles.detailItem}>
                      <DollarOutlined className={styles.icon} />
                      <span className={styles.label}>Phí khám tham khảo</span>
                    </div>
                    <span className={styles.value}>{doctor.fee}</span>
                  </div>
                </div>

                <div className={styles.rating}>
                  <Rate disabled defaultValue={doctor.rating} />
                  <span className={styles.reviewCount}>({doctor.reviews})</span>
                </div>
              </div>

              <div className={styles.actionSection}>
                <div className={styles.distance}>Cách bạn {doctor.distance}</div>
                <Button type='primary' className={styles.selectButton}>
                  Chọn bác sĩ
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
