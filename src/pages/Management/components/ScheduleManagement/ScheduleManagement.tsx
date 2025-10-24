'use client';

import { Button, Layout, Tabs } from 'antd';
import { useState } from 'react';

import { PlusOutlined } from '@ant-design/icons';

import styles from './ScheduleManagement.module.scss';
import AppointmentCard from './appointment-card';

interface Appointment {
  id: string;
  patientName: string;
  patientImage: string;
  condition: string;
  conditionLink: string;
  description: string;
  time: string;
  date: string;
  status: 'online' | 'offline';
  platform?: string;
}

const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'Nguyễn Thành Nam',
    patientImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
    condition: 'Bệnh lý',
    conditionLink: 'Có - đau rát sau khi ăn',
    description:
      'Đau từ lúc sau khi ăn, có chủ chứng ho nhiều và ho đờm.Có nhiều chủ chứng là phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhớ nên tư vấn',
    time: '17:00 - 18:00',
    date: '22 tháng 08, 2025',
    status: 'online',
    platform: 'Google Meet'
  },
  {
    id: '2',
    patientName: 'Nguyễn Thành Nam',
    patientImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
    condition: 'Bệnh lý',
    conditionLink: 'Có - đau rát sau khi ăn',
    description:
      'Đau từ lúc sau khi ăn, có chủ chứng ho nhiều và ho đờm.Có nhiều chủ chứng là phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhớ nên tư vấn',
    time: '17:00 - 18:00',
    date: '22 tháng 08, 2025',
    status: 'online',
    platform: 'Google Meet'
  },
  {
    id: '3',
    patientName: 'Nguyễn Thành Nam',
    patientImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
    condition: 'Bệnh lý',
    conditionLink: 'Có - đau rát sau khi ăn',
    description:
      'Đau từ lúc sau khi ăn, có chủ chứng ho nhiều và ho đờm.Có nhiều chủ chứng là phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhớ nên tư vấn',
    time: '17:00 - 18:00',
    date: '22 tháng 08, 2025',
    status: 'online',
    platform: 'Google Meet'
  }
];

export default function AppointmentManager() {
  const [activeTab, setActiveTab] = useState('approved');

  const tabItems = [
    {
      key: 'approved',
      label: (
        <span>
          Đã duyệt <span className={styles.badge}>02</span>
        </span>
      )
    },
    {
      key: 'online',
      label: (
        <span>
          Khám Online <span className={styles.badge}>02</span>
        </span>
      )
    },
    {
      key: 'clinic',
      label: (
        <span>
          Tại phòng khám <span className={styles.badge}>02</span>
        </span>
      )
    },
    {
      key: 'rejected',
      label: (
        <span>
          Từ chối <span className={styles.badgeRed}>00</span>
        </span>
      )
    }
  ];

  return (
    <Layout.Content className={styles.content}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quản lý lịch hẹn</h1>
        <Button type='primary' icon={<PlusOutlined />} className={styles.createBtn}>
          Tạo lịch hẹn
        </Button>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} className={styles.tabs} />

      <div className={styles.appointmentsList}>
        {mockAppointments.map((appointment) => (
          <AppointmentCard key={appointment.id} appointment={appointment} />
        ))}
      </div>
    </Layout.Content>
  );
}
