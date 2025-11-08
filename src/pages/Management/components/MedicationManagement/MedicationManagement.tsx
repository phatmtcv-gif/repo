'use client';

import { Button, Input, Layout, Pagination, Select, Table, Tag } from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';

import { ROUTES } from '@/utils';

import styles from './MedicationManagement.module.scss';

interface Medication {
  id: string;
  prescriptionId: string;
  patientName: string;
  disease: string;
  doctor: string;
  doctorTitle: string;
  date: string;
  status: 'pending' | 'completed' | 'processing' | 'cancelled';
  avatar: string;
}

const mockData: Medication[] = [
  {
    id: '1',
    prescriptionId: 'DT-1708',
    patientName: 'Nguyễn Thành Tùng',
    disease: 'Ho lâu ngày - Mẩn khóng viêm nhiễm có dấu hiệu ho lâu',
    doctor: 'PGS.TS. Nguyễn Thành Tùng',
    doctorTitle: '22/12/2025',
    date: '22/12/2025',
    status: 'pending',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1'
  },
  {
    id: '2',
    prescriptionId: 'DT-1708',
    patientName: 'Nguyễn Thành Tùng',
    disease: 'Ho lâu ngày - Mẩn khóng viêm nhiễm có dấu hiệu ho lâu',
    doctor: 'PGS.TS. Nguyễn Thành Tùng',
    doctorTitle: '22/12/2025',
    date: '22/12/2025',
    status: 'completed',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2'
  },
  {
    id: '3',
    prescriptionId: 'DT-1708',
    patientName: 'Nguyễn Thành Tùng',
    disease: 'Ho lâu ngày - Mẩn khóng viêm nhiễm có dấu hiệu ho lâu',
    doctor: 'PGS.TS. Nguyễn Thành Tùng',
    doctorTitle: '22/12/2025',
    date: '22/12/2025',
    status: 'processing',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3'
  },
  {
    id: '4',
    prescriptionId: 'DT-1708',
    patientName: 'Nguyễn Thành Tùng',
    disease: 'Ho lâu ngày - Mẩn khóng viêm nhiễm có dấu hiệu ho lâu',
    doctor: 'PGS.TS. Nguyễn Thành Tùng',
    doctorTitle: '22/12/2025',
    date: '22/12/2025',
    status: 'cancelled',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4'
  },
  {
    id: '5',
    prescriptionId: 'DT-1708',
    patientName: 'Nguyễn Thành Tùng',
    disease: 'Ho lâu ngày - Mẩn khóng viêm nhiễm có dấu hiệu ho lâu',
    doctor: 'PGS.TS. Nguyễn Thành Tùng',
    doctorTitle: '22/12/2025',
    date: '22/12/2025',
    status: 'completed',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=5'
  },
  {
    id: '6',
    prescriptionId: 'DT-1708',
    patientName: 'Nguyễn Thành Tùng',
    disease: 'Ho lâu ngày - Mẩn khóng viêm nhiễm có dấu hiệu ho lâu',
    doctor: 'PGS.TS. Nguyễn Thành Tùng',
    doctorTitle: '22/12/2025',
    date: '22/12/2025',
    status: 'completed',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=6'
  },
  {
    id: '7',
    prescriptionId: 'DT-1708',
    patientName: 'Nguyễn Thành Tùng',
    disease: 'Ho lâu ngày - Mẩn khóng viêm nhiễm có dấu hiệu ho lâu',
    doctor: 'PGS.TS. Nguyễn Thành Tùng',
    doctorTitle: '22/12/2025',
    date: '22/12/2025',
    status: 'pending',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=7'
  },
  {
    id: '8',
    prescriptionId: 'DT-1708',
    patientName: 'Nguyễn Thành Tùng',
    disease: 'Ho lâu ngày - Mẩn khóng viêm nhiễm có dấu hiệu ho lâu',
    doctor: 'PGS.TS. Nguyễn Thành Tùng',
    doctorTitle: '22/12/2025',
    date: '22/12/2025',
    status: 'pending',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=8'
  }
];

const getStatusTag = (status: string) => {
  const statusMap: Record<string, { color: string; label: string }> = {
    pending: { color: 'blue', label: 'Tạp chấp' },
    completed: { color: 'green', label: 'Hoàn thành' },
    processing: { color: 'orange', label: 'Đang xử lý' },
    cancelled: { color: 'red', label: 'Hủy bỏ' }
  };
  const config = statusMap[status] || statusMap.pending;
  return <Tag color={config.color}>{config.label}</Tag>;
};

export default function MedicationManagement() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const columns = [
    {
      title: 'Đơn thuốc',
      dataIndex: 'prescriptionId',
      key: 'prescriptionId',
      width: 120,
      render: (text: string, record: Medication) => (
        <div className={styles.prescriptionCell}>
          <div className={styles.prescriptionId}>{text}</div>
          <div className={styles.patientName}>{record.patientName}</div>
        </div>
      )
    },
    {
      title: 'Loại bệnh/Chẩn đoán',
      dataIndex: 'disease',
      key: 'disease',
      width: 250,
      render: (text: string) => <div className={styles.diseaseCell}>{text}</div>
    },
    {
      title: 'Bác sĩ kê đơn',
      dataIndex: 'doctor',
      key: 'doctor',
      width: 200,
      render: (text: string, record: Medication) => (
        <div className={styles.doctorCell}>
          <img src={record.avatar || '/placeholder.svg'} alt='doctor' className={styles.avatar} />
          <div>
            <div className={styles.doctorName}>{text}</div>
            <div className={styles.doctorDate}>{record.doctorTitle}</div>
          </div>
        </div>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => getStatusTag(status)
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 120,
      render: (_: unknown, record: Medication) => (
        <a
          href='#'
          className={styles.actionLink}
          onClick={(e) => {
            e.preventDefault();
            navigate(ROUTES.PRESCRIPTION_DETAIL.replace(':id', record.prescriptionId));
          }}
        >
          Xem chi tiết
        </a>
      )
    }
  ];

  return (
    <Layout.Content className={styles.content}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quản lý đơn thuốc</h1>
        <Button type='primary' icon={<PlusOutlined />} className={styles.createBtn}>
          Tạo đơn thuốc
        </Button>
      </div>

      <div className={styles.statsContainer}>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#E6F4FF' }}>
            <span style={{ fontSize: '24px' }}>📋</span>
          </div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Tổng đơn thuốc</div>
            <div className={styles.statValue}>50</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#FFF7E6' }}>
            <span style={{ fontSize: '24px' }}>⏳</span>
          </div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Đang chưa bị</div>
            <div className={styles.statValue}>25</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#F6FFED' }}>
            <span style={{ fontSize: '24px' }}>✓</span>
          </div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Hoàn thành</div>
            <div className={styles.statValue}>25</div>
          </div>
        </div>
      </div>

      <div className={styles.filterContainer}>
        <Input placeholder='Tìm kiếm nơi thuốc' prefix={<SearchOutlined />} className={styles.searchInput} />
        <Select
          defaultValue='all'
          className={styles.filterSelect}
          options={[
            { label: 'Trạng thái đơn: Tất cả', value: 'all' },
            { label: 'Đang chưa bị', value: 'pending' },
            { label: 'Hoàn thành', value: 'completed' },
            { label: 'Đang xử lý', value: 'processing' },
            { label: 'Hủy bỏ', value: 'cancelled' }
          ]}
        />
      </div>

      <div className={styles.tableContainer}>
        <Table
          columns={columns}
          dataSource={mockData.map((item) => ({ ...item, key: item.id }))}
          pagination={false}
          className={styles.table}
        />
      </div>

      <div className={styles.paginationContainer}>
        <Pagination
          current={currentPage}
          total={50}
          pageSize={pageSize}
          onChange={setCurrentPage}
          showSizeChanger={false}
        />
      </div>
    </Layout.Content>
  );
}
