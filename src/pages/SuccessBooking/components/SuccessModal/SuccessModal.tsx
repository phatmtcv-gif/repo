import type React from 'react';

import { IconSuccessBooking } from '@/assets/Icons';
import { Confetti } from '@/assets/images';
import { Button } from '@/components/ui';

import styles from './SuccessModal.module.scss';

export interface SuccessModalProps {
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  subtitleBold?: string;
  infoBox?: string;
  timeSlot?: {
    label: string;
    time: string;
    date: string;
  };
  onExit?: () => void;
  onReturnHome?: () => void;
  onViewAppointments?: () => void;
  className?: string;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
  title,
  titleHighlight,
  subtitle,
  subtitleBold,
  infoBox,
  timeSlot,
  onReturnHome,
  onViewAppointments,
  className
}) => {
  return (
    <div className={`${styles.successModal} ${className}`}>
      <div className={styles.confetti} style={{ backgroundImage: `url(${Confetti})` }} />

      <div className={styles.iconWrapper}>
        <IconSuccessBooking />
      </div>

      <h2 className={styles.title}>
        {title}
        {titleHighlight && <span className={styles.highlight}> {titleHighlight}</span>}
      </h2>

      <div className={styles.line}>
        <svg width='371' height='24' viewBox='0 0 371 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
          <circle cy='12' r='12' fill='#F4F6F8' />
          <line
            x1='22'
            y1='11.4'
            x2='349'
            y2='11.4'
            stroke='#919EAB'
            stroke-opacity='0.2'
            stroke-width='1.2'
            stroke-dasharray='6 6'
          />
          <circle cx='371' cy='12' r='12' fill='#F4F6F8' />
        </svg>
      </div>

      {subtitle && (
        <div className={styles.subtitle}>
          <p>{subtitle}</p>
          {subtitleBold && <p className={styles.bold}>{subtitleBold}</p>}
        </div>
      )}

      {timeSlot && (
        <div className={styles.timeSlot}>
          <div className={styles.timeSlotRow}>
            <span className={styles.label}>{timeSlot.label}</span>
            <div className={styles.timeInfo}>
              <span className={styles.time}>{timeSlot.time}</span>
              <span className={styles.date}>{timeSlot.date}</span>
            </div>
          </div>
        </div>
      )}

      {infoBox && <div className={styles.infoBox} dangerouslySetInnerHTML={{ __html: infoBox }}></div>}

      <div className={styles.actions}>
        {onViewAppointments ? (
          <Button
            block
            variant='outlined'
            buttonSize='large'
            className={styles.appointmentButton}
            onClick={onViewAppointments}
          >
            Xem lịch khám
          </Button>
        ) : (
          <Button block variant='outlined' buttonSize='large' className={styles.homeButton} onClick={onReturnHome}>
            Quay về trang chủ
          </Button>
        )}
      </div>
    </div>
  );
};

export default SuccessModal;
