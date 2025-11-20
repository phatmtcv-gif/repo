import { Input, Modal, Radio } from 'antd';
import { useEffect, useState } from 'react';

import { AppointmentResponse } from '@/types/book-appointment';

import styles from './CancelAppointmentModal.module.scss';

const { TextArea } = Input;

interface CancelAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  isLoading?: boolean;
  appointment?: AppointmentResponse | null;
}

const REASON_OPTIONS = {
  BUSY: 'Tôi bận, không thể tham gia vào giờ này',
  CHANGE_DOCTOR: 'Tôi muốn đổi sang bác sĩ khác / chuyên khoa khác',
  PERSONAL: 'Lý do cá nhân',
  OTHER: 'Khác'
};

export default function CancelAppointmentModal({
  open,
  onClose,
  onConfirm,
  isLoading = false,
  appointment
}: CancelAppointmentModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [otherReason, setOtherReason] = useState('');

  useEffect(() => {
    if (!open) {
      setSelectedReason('');
      setOtherReason('');
    }
  }, [open]);

  const handleConfirm = () => {
    const finalReason = selectedReason === REASON_OPTIONS.OTHER ? otherReason : selectedReason;
    onConfirm(finalReason);
  };

  const handleClose = () => {
    setSelectedReason('');
    setOtherReason('');
    onClose();
  };

  const isConfirmDisabled = !selectedReason || (selectedReason === REASON_OPTIONS.OTHER && !otherReason.trim());

  // Format doctor name
  const doctorDisplayName = appointment
    ? appointment.doctor_title
      ? `${appointment.doctor_title} - ${appointment.doctor_name || 'Bác sĩ'}`
      : appointment.doctor_name || 'Bác sĩ'
    : 'Bác sĩ';

  return (
    <Modal
      title={<span className={styles.modalTitle}>Huỷ lịch hẹn với bác sĩ</span>}
      open={open}
      onCancel={handleClose}
      onOk={handleConfirm}
      okText='Huỷ lịch hẹn'
      cancelText='Huỷ'
      okType='danger'
      className={styles.modal}
      centered
      width={500}
      maskClosable={true}
      confirmLoading={isLoading}
      okButtonProps={{ disabled: isConfirmDisabled }}
      cancelButtonProps={{ className: styles.cancelButton }}
    >
      <div className={styles.content}>
        <div className={styles.warningBanner}>Bạn có chắc muốn từ chối yêu cầu này?</div>

        <div className={styles.doctorInfoSection}>
          <label className={styles.doctorInfoLabel}>Tên bác sĩ</label>
          <p className={styles.doctorInfoValue}>{doctorDisplayName}</p>
        </div>

        <div className={styles.reasonSection}>
          <label className={styles.reasonLabel}>Lý do từ chối</label>
          <Radio.Group
            value={selectedReason}
            onChange={(e) => setSelectedReason(e.target.value)}
            className={styles.radioGroup}
          >
            <Radio value={REASON_OPTIONS.BUSY} className={styles.radioOption}>
              {REASON_OPTIONS.BUSY}
            </Radio>
            <Radio value={REASON_OPTIONS.CHANGE_DOCTOR} className={styles.radioOption}>
              {REASON_OPTIONS.CHANGE_DOCTOR}
            </Radio>
            <Radio value={REASON_OPTIONS.PERSONAL} className={styles.radioOption}>
              {REASON_OPTIONS.PERSONAL}
            </Radio>
            <Radio value={REASON_OPTIONS.OTHER} className={styles.radioOption}>
              {REASON_OPTIONS.OTHER}
            </Radio>
          </Radio.Group>

          {selectedReason === REASON_OPTIONS.OTHER && (
            <TextArea
              placeholder='Nhập lý do của bạn'
              value={otherReason}
              onChange={(e) => setOtherReason(e.target.value)}
              rows={4}
              className={styles.textArea}
              maxLength={500}
            />
          )}
        </div>
      </div>
    </Modal>
  );
}
