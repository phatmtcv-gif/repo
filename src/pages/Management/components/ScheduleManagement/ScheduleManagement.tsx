import { Layout, Tabs } from 'antd';
import { useState } from 'react';

import IconPlus from '@/assets/Icons/icon_plus';
import { useGetModalAtom } from '@/atoms';
import { Button } from '@/components/ui';
import { MODAL_TYPES } from '@/utils';

import AppointmentCard from './AppointmentCard/appointment-card';
import AppointmentModal from './AppointmentModal/appointment-modal';
import styles from './ScheduleManagement.module.scss';

interface Appointment {
  id: string;
  patientName: string;
  patientImage: string;
  condition: string;
  conditionLink: string;
  description: string;
  time: string;
  date: string;
  status: 'approved' | 'online' | 'clinic' | 'rejected';
  platform?: string;
  form: 'online' | 'clinic';
}

const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'Nguyễn Thành Nam',
    patientImage: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Jade',
    condition: 'Bệnh lý',
    conditionLink: 'Có - đau rát sau khi ăn',
    description:
      'Đau từ lúc sau khi ăn, có chủ chứng ho nhiều và ho đờm.Có nhiều chủ chứng là phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhớ nên tư vấn',
    time: '17:00 - 18:00',
    date: '22 tháng 08, 2025',
    status: 'approved',
    platform: 'Online - Google Meet',
    form: 'online'
  },
  {
    id: '2',
    patientName: 'Nguyễn Thành Nam',
    patientImage: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Jade',
    condition: 'Bệnh lý',
    conditionLink: 'Có - đau rát sau khi ăn',
    description:
      'Đau từ lúc sau khi ăn, có chủ chứng ho nhiều và ho đờm.Có nhiều chủ chứng là phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhớ nên tư vấn',
    time: '17:00 - 18:00',
    date: '22 tháng 08, 2025',
    status: 'online',
    platform: 'Tại phòng khám',
    form: 'clinic'
  },
  {
    id: '3',
    patientName: 'Nguyễn Thành Nam',
    patientImage: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Jade',
    condition: 'Bệnh lý',
    conditionLink: 'Có - đau rát sau khi ăn',
    description:
      'Đau từ lúc sau khi ăn, có chủ chứng ho nhiều và ho đờm.Có nhiều chủ chứng là phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhớ nên tư vấn',
    time: '17:00 - 18:00',
    date: '22 tháng 08, 2025',
    status: 'rejected',
    platform: 'Tại phòng khám',
    form: 'clinic'
  },
  {
    id: '3',
    patientName: 'Nguyễn Thành Nam',
    patientImage: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Jade',
    condition: 'Bệnh lý',
    conditionLink: 'Có - đau rát sau khi ăn',
    description:
      'Đau từ lúc sau khi ăn, có chủ chứng ho nhiều và ho đờm.Có nhiều chủ chứng là phát sinh mà search GG với chatgpt ra toàn các bệnh nguy hiểm nên nhớ nên tư vấn',
    time: '17:00 - 18:00',
    date: '22 tháng 08, 2025',
    status: 'clinic',
    platform: 'Online - Google Meet',
    form: 'online'
  }
];

export default function AppointmentManager() {
  const [activeTab, setActiveTab] = useState('approved');
  const { openModal, isVisibleModal } = useGetModalAtom();

  const tabItems = [
    {
      key: 'approved',
      label: (
        <span>
          Đã duyệt{' '}
          <span className={`${styles.badge} ${styles.approved}`}>
            {mockAppointments.filter((appointment) => appointment.status === 'approved').length}
          </span>
        </span>
      )
    },
    {
      key: 'online',
      label: (
        <span>
          Khám Online{' '}
          <span className={`${styles.badge} ${styles.online}`}>
            {mockAppointments.filter((appointment) => appointment.status === 'online').length}
          </span>
        </span>
      )
    },
    {
      key: 'clinic',
      label: (
        <span>
          Tại phòng khám{' '}
          <span className={`${styles.badge} ${styles.clinic}`}>
            {mockAppointments.filter((appointment) => appointment.status === 'clinic').length}
          </span>
        </span>
      )
    },
    {
      key: 'rejected',
      label: (
        <span>
          Từ chối{' '}
          <span className={`${styles.badge} ${styles.rejected}`}>
            {mockAppointments.filter((appointment) => appointment.status === 'rejected').length}
          </span>
        </span>
      )
    }
  ];

  return (
    <Layout.Content className={styles.content}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quản lý lịch hẹn</h1>
        <Button
          onClick={() => openModal(MODAL_TYPES.APPOINTMENT_MODAL)}
          variant='outlined'
          icon={<IconPlus />}
          className={styles.createBtn}
        >
          Tạo lịch hẹn
        </Button>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} className={styles.tabs} />

      <div className={styles.appointmentsList}>
        {mockAppointments
          .filter((appointment) => appointment.status === activeTab)
          .map((appointment) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
      </div>
      <AppointmentModal open={isVisibleModal === MODAL_TYPES.APPOINTMENT_MODAL} onClose={() => openModal(null)} />
    </Layout.Content>
  );
}
