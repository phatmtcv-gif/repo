import dayjs from 'dayjs';

import { Form, Input, Radio, RadioChangeEvent } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect, useState } from 'react';

import { Modal } from '@/components/ui';
import { AppointmentResponse } from '@/types/book-appointment';

import styles from './reject-appointment-modal.module.scss';

interface RejectAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  appointment: AppointmentResponse | null;
  onConfirm: (reason: string) => void;
  isLoading?: boolean;
}

const REJECTION_REASONS = {
  CONFLICTING_SCHEDULE: 'conflicting_schedule',
  NOT_SUITABLE_SPECIALTY: 'not_suitable_specialty',
  PERSONAL_REASON: 'personal_reason',
  OTHER: 'other'
} as const;

const REJECTION_REASON_LABELS = {
  [REJECTION_REASONS.CONFLICTING_SCHEDULE]: 'Lịch làm việc trùng',
  [REJECTION_REASONS.NOT_SUITABLE_SPECIALTY]: 'Bệnh nhân không phù hợp chuyên môn',
  [REJECTION_REASONS.PERSONAL_REASON]: 'Lý do cá nhân',
  [REJECTION_REASONS.OTHER]: 'Khác'
} as const;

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

export default function RejectAppointmentModal({
  open,
  onClose,
  appointment,
  onConfirm,
  isLoading = false
}: RejectAppointmentModalProps) {
  const [form] = useForm();
  const [selectedReason, setSelectedReason] = useState<string>(REJECTION_REASONS.CONFLICTING_SCHEDULE);

  useEffect(() => {
    if (open) {
      form.setFieldsValue({
        reason: REJECTION_REASONS.CONFLICTING_SCHEDULE,
        customReason: ''
      });
      setSelectedReason(REJECTION_REASONS.CONFLICTING_SCHEDULE);
    }
  }, [open, form]);

  if (!appointment) return null;

  const patientName = appointment.patient_name || 'N/A';
  const timeStr = `${formatTimeFromMinutes(appointment.start_time)} - ${formatTimeFromMinutes(appointment.end_time)}`;
  const dateStr = formatBookingDate(appointment.booking_day);
  const examinationMethod = getExaminationMethod(appointment);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const reasonCode = values.reason;
      const customReason = values.customReason || '';

      // If custom reason is provided, use it. Otherwise, use the Vietnamese label for the selected reason
      const reasonText =
        customReason.trim() ||
        REJECTION_REASON_LABELS[reasonCode as keyof typeof REJECTION_REASON_LABELS] ||
        reasonCode;

      onConfirm(reasonText);
    });
  };

  const handleReasonChange = (e: RadioChangeEvent) => {
    setSelectedReason(e.target.value);
    if (e.target.value !== REJECTION_REASONS.OTHER) {
      form.setFieldsValue({ customReason: '' });
    }
  };

  return (
    <Modal
      title={
        <div className={styles.titleContainer}>
          <span className={styles.titleText}>Từ chối lịch hẹn</span>
        </div>
      }
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText='Từ chối lịch hẹn'
      cancelText='Huỷ'
      className={styles.modal}
      centered
      width={500}
      maskClosable={true}
      confirmLoading={isLoading}
    >
      <Form form={form} layout='vertical' className={styles.form}>
        <div className={styles.confirmationMessageBox}>
          <p className={styles.confirmationMessage}>Bạn có chắc muốn từ chối yêu cầu này?</p>
        </div>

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

        <div className={styles.reasonSection}>
          <h3 className={styles.reasonTitle}>Lý Do từ chối</h3>
          <Form.Item name='reason' rules={[{ required: true, message: 'Vui lòng chọn lý do từ chối' }]}>
            <Radio.Group onChange={handleReasonChange} className={styles.radioGroup}>
              {Object.entries(REJECTION_REASON_LABELS).map(([value, label]) => (
                <Radio key={value} value={value} className={styles.radioOption}>
                  {label}
                </Radio>
              ))}
            </Radio.Group>
          </Form.Item>

          {selectedReason === REJECTION_REASONS.OTHER && (
            <Form.Item
              name='customReason'
              rules={[
                { required: true, message: 'Vui lòng nhập lý do từ chối' },
                { min: 5, message: 'Lý do phải có ít nhất 5 ký tự' }
              ]}
            >
              <Input.TextArea
                placeholder='Nhập lý do của bạn'
                rows={4}
                className={styles.textArea}
                maxLength={500}
                showCount
              />
            </Form.Item>
          )}
        </div>
      </Form>
    </Modal>
  );
}
