'use client';

import { Avatar, Button, Input, Pagination, Select, Space, Tag } from 'antd';
import { useState } from 'react';

import { DeleteOutlined, EditOutlined, EnvironmentOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';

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
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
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
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
    date: '22/08/2025',
    location: 'Hồ Chí Minh',
    doctor: 'Nơi'
  },
  {
    id: '6',
    name: 'Hoàng Minh Tuấn',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hoàng',
    condition: 'Ho lâu ngày - Mắc khăng ưm niêu',
    description: 'Ho lâu ngày - Mắc khăng ưm niêu có đau tức sau khi ăn - Hẹn tái khám - Hẹn tái 3 dùng...',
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
  }
];

export default function PrescriptionTreatment() {
  const [searchText, setSearchText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredPatients = mockPatients.filter((patient) =>
    patient.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const paginatedPatients = filteredPatients.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Kê đơn và điều trị</h1>
        <div className={styles.controls}>
          <Input
            placeholder='Tìm kiếm bệnh nhân'
            prefix={<SearchOutlined />}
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
            options={[
              { label: 'Khu vực: Tất cả', value: 'all' },
              { label: 'Hà Nội', value: 'hanoi' },
              { label: 'Hồ Chí Minh', value: 'hcm' },
              { label: 'Đà Nẵng', value: 'danang' }
            ]}
          />
          <Button type='primary' icon={<PlusOutlined />} className={styles.createBtn}>
            Tạo đơn thuốc
          </Button>
        </div>
      </div>

      <div className={styles.cardsGrid}>
        {paginatedPatients.map((patient) => (
          <div key={patient.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <Avatar src={patient.avatar} size={48} className={styles.avatar} />
              <Tag color='cyan' className={styles.badge}>
                Nguyễn bệnh nhân
              </Tag>
            </div>

            <h3 className={styles.patientName}>{patient.name}</h3>

            <div className={styles.condition}>
              <span className={styles.conditionLabel}>Ho lâu ngày - Mắc khăng ưm niêu</span>
            </div>

            <p className={styles.description}>{patient.description}</p>

            <div className={styles.date}>{patient.date}</div>

            <div className={styles.locationInfo}>
              <Space size='small'>
                <EnvironmentOutlined />
                <span>{patient.location}</span>
              </Space>
            </div>

            <div className={styles.actions}>
              <Button type='text' icon={<EditOutlined />} size='small' />
              <Button type='text' icon={<DeleteOutlined />} size='small' danger />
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
    </div>
  );
}
