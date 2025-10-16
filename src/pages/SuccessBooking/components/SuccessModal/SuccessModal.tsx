import { Button } from 'antd';
import type React from 'react';

import { Confetti } from '@/assets/images';

import { CheckCircleFilled } from '@ant-design/icons';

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
}
const SuccessModal: React.FC<SuccessModalProps> = ({
  title,
  titleHighlight,
  subtitle,
  subtitleBold,
  infoBox,
  timeSlot,
  onExit,
  onReturnHome
}) => {
  return (
    <div className={styles.successModal}>
      <div className={styles.confetti} style={{ backgroundImage: `url(${Confetti})` }} />

      {/* Success icon */}
      <div className={styles.iconWrapper}>
        <CheckCircleFilled className={styles.successIcon} />
      </div>

      {/* Title */}
      <h2 className={styles.title}>
        {title}
        {titleHighlight && <span className={styles.highlight}> {titleHighlight}</span>}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <div className={styles.subtitle}>
          <p>{subtitle}</p>
          {subtitleBold && <p className={styles.bold}>{subtitleBold}</p>}
        </div>
      )}

      {/* Time slot info */}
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

      {/* Info box */}
      {infoBox && (
        <div className={styles.infoBox}>
          <p>{infoBox}</p>
        </div>
      )}

      {/* Action buttons */}
      <div className={styles.actions}>
        <Button size='large' className={styles.exitButton} onClick={onExit}>
          Thoát
        </Button>
        <Button type='primary' size='large' className={styles.homeButton} onClick={onReturnHome}>
          Quay về trang chủ
        </Button>
      </div>
    </div>
  );
};

export default SuccessModal;
