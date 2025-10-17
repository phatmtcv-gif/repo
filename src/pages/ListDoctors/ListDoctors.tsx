import { Card, Dropdown, Form, Input, Rate } from 'antd';
import type { MenuProps } from 'antd';
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import {
  IconBankNote,
  IconBriefcase,
  IconChevronLeft,
  IconClock,
  IconFilterOutlined,
  IconHospital,
  IconMarkerPin01
} from '@/assets/Icons';
import { Doctor as DoctorImg } from '@/assets/images';
import { Button, Tag } from '@/components/ui';
import { ROUTES } from '@/utils';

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
  const { formatMessage } = useIntl();
  const [selectedDistance, setSelectedDistance] = useState('<0.5 km');
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const menuItems: MenuProps['items'] = distanceOptions.map((option) => ({
    key: option.key,
    label: option.label,
    onClick: () => {
      console.log(form.getFieldValue('address'));
      setSelectedDistance(option.label);
    }
  }));

  const handleChoseDoctor = (doctorId: number) => {
    const path = ROUTES.DOCTOR_PROFILE.replace(':id', doctorId.toString());
    navigate(path);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button variant='outlined' icon={<IconChevronLeft />} className={styles.backButton}>
          {formatMessage({ id: 'list_doctors_back_button' })}
        </Button>
        <h1 className={styles.title}>{formatMessage({ id: 'list_doctors_title' })}</h1>
      </div>

      <div className={styles.searchSection}>
        <div className={styles.infoBox}>{formatMessage({ id: 'list_doctors_info_box' })}</div>

        <Form form={form} className={styles.searchBar}>
          <Form.Item name='address' className={styles.searchInput}>
            <Input
              placeholder={formatMessage({ id: 'list_doctors_search_placeholder' })}
              className={styles.searchInput}
            />
          </Form.Item>
          <Dropdown menu={{ items: menuItems }} trigger={['click']} placement='bottomRight'>
            <Button variant='outlined' icon={<IconFilterOutlined />} className={styles.filterButton}>
              {selectedDistance}
            </Button>
          </Dropdown>
        </Form>
      </div>

      <div className={styles.doctorList}>
        {mockDoctors.map((doctor) => (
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
        ))}
      </div>
    </div>
  );
}
