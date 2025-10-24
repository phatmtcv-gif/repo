'use client';

import { Avatar, Button } from 'antd';

import { VideoCameraOutlined } from '@ant-design/icons';

import styles from './appointment-card.module.scss';

interface AppointmentCardProps {
  appointment: {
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
  };
}

export default function AppointmentCard({ appointment }: AppointmentCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        <div className={styles.patientInfo}>
          <Avatar src={appointment.patientImage} size={56} className={styles.avatar} />
          <div className={styles.patientDetails}>
            <h3 className={styles.patientName}>{appointment.patientName}</h3>
            <div className={styles.condition}>
              <span className={styles.conditionLabel}>{appointment.condition}</span>
              <a href='#' className={styles.conditionLink}>
                {appointment.conditionLink}
              </a>
            </div>
            <p className={styles.description}>{appointment.description}</p>
          </div>
        </div>

        <div className={styles.appointmentDetails}>
          <div className={styles.timeSection}>
            <div className={styles.label}>Thời gian đặt lịch khám</div>
            <div className={styles.time}>{appointment.time}</div>
            <div className={styles.date}>{appointment.date}</div>
          </div>

          <div className={styles.statusSection}>
            <div className={styles.label}>Hình thức</div>
            <div className={styles.status}>
              <VideoCameraOutlined className={styles.icon} />
              <span>
                {appointment.status === 'online' ? 'Online' : 'Offline'} - {appointment.platform}
              </span>
            </div>
          </div>

          <Button type='primary' className={styles.enterBtn}>
            Vào buổi khám
          </Button>
        </div>
      </div>
    </div>
  );
}
