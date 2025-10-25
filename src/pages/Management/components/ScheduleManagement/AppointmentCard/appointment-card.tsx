import { Avatar } from 'antd';

import { IconGoogleMeet, IconMarkerPin02 } from '@/assets/Icons';
import { Button } from '@/components/ui';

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
    status: 'approved' | 'online' | 'clinic' | 'rejected';
    platform?: string;
    form: 'online' | 'clinic';
  };
}

export default function AppointmentCard({ appointment }: AppointmentCardProps) {
  console.log('appointment.form', appointment);
  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        <div className={styles.patientInfo}>
          <Avatar src={appointment.patientImage} size={48} className={styles.avatar} />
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
          <div className={styles.detailsInfo}>
            <div className={styles.timeSection}>
              <div className={styles.label}>Thời gian đặt lịch khám</div>
              <div className={styles.timeDateContainer}>
                <div className={styles.time}>{appointment.time}</div>
                <div className={styles.date}>{appointment.date}</div>
              </div>
            </div>

            <div className={styles.statusSection}>
              {appointment.form === 'online' ? <IconGoogleMeet /> : <IconMarkerPin02 />}
              <div className={styles.status}>
                <div className={styles.label}>Hình thức</div>
                <span>{appointment.platform}</span>
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            {appointment.status === 'approved' ? (
              <Button variant='filled' block className={styles.enterBtn}>
                Vào buổi khám
              </Button>
            ) : (
              <>
                <Button variant='outlined' block className={styles.cancelBtn}>
                  Từ chối
                </Button>
                <Button variant='filled' block className={styles.enterBtn}>
                  Chấp nhận
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
