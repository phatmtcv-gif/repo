import { Input, Modal } from 'antd';
import { useEffect, useState } from 'react';

import styles from './CancelAppointmentModal.module.scss';

const { TextArea } = Input;

interface CancelAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  isLoading?: boolean;
}
export default function CancelAppointmentModal({
  open,
  onClose,
  onConfirm,
  isLoading = false
}: CancelAppointmentModalProps) {
  const [reason, setReason] = useState('');

  useEffect(() => {
    if (!open) {
      setReason('');
    }
  }, [open]);

  const handleConfirm = () => {
    onConfirm(reason);
  };

  const handleClose = () => {
    setReason('');
    onClose();
  };

  return (
    <Modal
      title={<span className={styles.modalTitle}>Xác nhận huỷ lịch hẹn</span>}
      open={open}
      onCancel={handleClose}
      onOk={handleConfirm}
      okText='Xác nhận huỷ lịch hẹn'
      cancelText='Huỷ'
      okType='danger'
      className={styles.modal}
      centered
      width={500}
      maskClosable={true}
      confirmLoading={isLoading}
      okButtonProps={{ disabled: !reason.trim() }}
      cancelButtonProps={{ className: styles.cancelButton }}
    >
      <div className={styles.content}>
        <p className={styles.description}>Sau khi xác nhận, hệ thống sẽ ghi nhận trạng thái "Huỷ đơn" cho đơn này.</p>
        <p className={styles.warning}>
          Lưu ý: Sau khi từ chối, <strong>lịch hẹn sẽ không thể được xử lý hoặc khôi phục lại.</strong>
        </p>

        <div className={styles.reasonSection}>
          <label className={styles.reasonLabel}>Lý do từ chối</label>
          <TextArea
            placeholder='Nhập lý do từ chối lịch hẹn'
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            className={styles.textArea}
            maxLength={500}
          />
        </div>
      </div>
    </Modal>
  );
}
