import { Avatar, Divider, Input, Select, Tag } from 'antd';
import { useState } from 'react';

import {
  IconChevronDown,
  IconFileCheck02,
  IconMarkerPin01,
  IconMedicine,
  IconSearch,
  IconUser01
} from '@/assets/Icons';
import { useGetModalAtom } from '@/atoms';
import { Button, Pagination } from '@/components/ui';
import { MODAL_TYPES } from '@/utils/constants';

import { ModalCreatePrescription } from './ModalCreatePrescription/ModalCreatePrescription';
import styles from './PrescriptionTreatment.module.scss';

interface PatientCard {
  id: string;
  name: string;
  avatar: string;
  condition: string;
  description: string;
  date: string;
  location: string;
  doctor: string;
}

const mockPatients: PatientCard[] = [
  {
    id: '1',
    name: 'Nguyễn Minh Toàn',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nguyễn',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description:
      'Ho lâu ngày - Miễn kháng sinh nếu có dấu hiệu ho lâu thì tìm tới bác sĩ ngay nếu có biến chứng - Hiển thị 3 dòng ...',
    date: '22/08/2025',
    location: 'Hà Nội',
    doctor: 'Nơi'
  },
  {
    id: '2',
    name: 'Trần Thị Dương',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Trần',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Bình Tân',
    doctor: 'Nơi'
  },
  {
    id: '3',
    name: 'Nguyễn Hà Phương',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Phương',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Bình Tân',
    doctor: 'Nơi'
  },
  {
    id: '4',
    name: 'Cao Thị Lý Hải',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cao',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Lâm Đồng',
    doctor: 'Nơi'
  },
  {
    id: '5',
    name: 'Trần Thị Chung',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chung',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description:
      'Ho lâu ngày - Miễn kháng sinh nếu có dấu hiệu ho lâu thì tìm tới bác sĩ ngay nếu có biến chứng - Hiển thị 3 dòng ...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  },
  {
    id: '6',
    name: 'Hoàng Minh Tuấn',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hoàng',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description:
      'Ho lâu ngày - Miễn kháng sinh nếu có dấu hiệu ho lâu thì tìm tới bác sĩ ngay nếu có biến chứng - Hiển thị 3 dòng ...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  },
  {
    id: '7',
    name: 'Trần Thị Mỹ Dung',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dung',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  },
  {
    id: '8',
    name: 'Nguyễn Hoàng Kiên Dung',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kiên',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  },
  {
    id: '9',
    name: 'Trần Sơn Nam',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nam',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  },
  {
    id: '10',
    name: 'Trần Thị Mỹ Dung',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dung',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  },
  {
    id: '11',
    name: 'Nguyễn Hoàng Kiên Dung',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kiên',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  },
  {
    id: '12',
    name: 'Trần Sơn Nam',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nam',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  }
];

export default function PrescriptionTreatment() {
  const [searchText, setSearchText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();

  const filteredPatients = mockPatients.filter((patient) =>
    patient.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const paginatedPatients = filteredPatients.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Kê đơn và điều trị</h1>
        <Button
          variant='filled'
          className={styles.createBtn}
          onClick={() => openModal(MODAL_TYPES.DOCTOR_CREATE_PRESCRIPTION_MODAL)}
        >
          Tạo đơn thuốc
        </Button>
      </div>

      <div className={styles.controls}>
        <Input
          placeholder='Tìm kiếm bệnh nhân'
          prefix={<IconSearch color='text/secondary' />}
          className={styles.searchInput}
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setCurrentPage(1);
          }}
        />
        <Select
          defaultValue='all'
          className={styles.filterSelect}
          suffixIcon={<IconChevronDown />}
          options={[
            { label: 'Khu vực: Tất cả', value: 'all' },
            { label: 'Hà Nội', value: 'hanoi' },
            { label: 'Hồ Chí Minh', value: 'hcm' },
            { label: 'Đà Nẵng', value: 'danang' }
          ]}
        />
      </div>

      <div className={styles.cardsGrid}>
        {paginatedPatients.map((patient) => (
          <div key={patient.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <Avatar src={patient.avatar} size={48} className={styles.avatar} />
              <div className={styles.patientInfo}>
                <Tag className={styles.tag}>Người khám bệnh</Tag>
                <h3 className={styles.patientName}>{patient.name}</h3>
              </div>
            </div>

            <div className={styles.condition}>
              <IconFileCheck02 />
              <p className={styles.description}>{patient.description}</p>
            </div>

            <div className={styles.dateContainer}>
              <div className={styles.dateLabel}>Ngày tạo đơn</div>
              <div className={styles.dateValue}>{patient.date}</div>
            </div>

            <Divider variant='dashed' />

            <div className={styles.footer}>
              <div className={styles.footerItem}>
                <IconUser01 />
                <div>Nam</div>
              </div>
              <div className={styles.footerItem}>
                <IconMarkerPin01 color='secondary' />
                <div>{patient.location}</div>
              </div>
              <div className={styles.footerItem}>
                <IconMedicine />
                <div>3</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.pagination}>
        <Pagination
          current={currentPage}
          total={filteredPatients.length}
          pageSize={itemsPerPage}
          onChange={setCurrentPage}
          showSizeChanger={false}
        />
      </div>
      <ModalCreatePrescription
        visible={isVisibleModal === MODAL_TYPES.DOCTOR_CREATE_PRESCRIPTION_MODAL}
        onClose={() => closeModal()}
      />
    </div>
  );
}
