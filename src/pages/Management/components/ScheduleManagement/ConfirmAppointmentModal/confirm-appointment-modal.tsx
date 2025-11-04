import dayjs from 'dayjs';

import { Modal } from '@/components/ui';
import { AppointmentResponse } from '@/types/book-appointment';

import styles from './confirm-appointment-modal.module.scss';

interface ConfirmAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  appointment: AppointmentResponse | null;
  onConfirm: () => void;
  isLoading?: boolean;
}

/**
 * Convert minutes from midnight to HH:mm format
 */
const formatTimeFromMinutes = (minutes: number | null | undefined): string => {
  if (minutes == null || typeof minutes !== 'number' || isNaN(minutes)) {
    return '--:--';
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
};

/**
 * Format booking day from DD-MM-YYYY to display format
 */
const formatBookingDate = (bookingDay: string | null | undefined): string => {
  if (!bookingDay || typeof bookingDay !== 'string') {
    return 'Ngày không hợp lệ';
  }
  const date = dayjs(bookingDay, 'DD-MM-YYYY');
  if (!date.isValid()) return bookingDay;
  return date.format('DD [tháng] MM, YYYY');
};

/**
 * Get examination method display text
 */
const getExaminationMethod = (appointment: AppointmentResponse | null): string => {
  if (!appointment) return 'N/A';
  return appointment.appointment_type === 'online' ? 'Google Meet' : 'Tại phòng khám';
};

export default function ConfirmAppointmentModal({
  open,
  onClose,
  appointment,
  onConfirm,
  isLoading = false
}: ConfirmAppointmentModalProps) {
  if (!appointment) return null;

  const patientName = appointment.patient_name || 'N/A';
  const timeStr = `${formatTimeFromMinutes(appointment.start_time)} - ${formatTimeFromMinutes(appointment.end_time)}`;
  const dateStr = formatBookingDate(appointment.booking_day);
  const examinationMethod = getExaminationMethod(appointment);

  return (
    <Modal
      title={
        <div className={styles.titleContainer}>
          <span className={styles.titleText}>Xác nhận lịch hẹn</span>
        </div>
      }
      open={open}
      onCancel={onClose}
      onOk={onConfirm}
      okText='Xác nhận'
      cancelText='Huỷ'
      className={styles.modal}
      centered
      width={500}
      maskClosable={true}
      confirmLoading={isLoading}
    >
      <div className={styles.content}>
        <div className={styles.infoSection}>
          <div className={styles.infoRow}>
            <span className={styles.label}>Tên bệnh nhân</span>
            <span className={styles.value}>{patientName}</span>
          </div>

          <div className={styles.infoRow}>
            <span className={styles.label}>Giờ khám</span>
            <span className={styles.value}>
              {timeStr}, {dateStr}
            </span>
          </div>

          <div className={styles.infoRow}>
            <span className={styles.label}>Hình thức khám</span>
            <span className={styles.value}>{examinationMethod}</span>
          </div>
        </div>

        <div className={styles.confirmationMessageBox}>
          <p className={styles.confirmationMessage}>
            Bạn có chắc chắn muốn xác nhận lịch hẹn này? Hệ thống sẽ gửi thông báo cho bệnh nhân.
          </p>
        </div>
      </div>
    </Modal>
  );
}
