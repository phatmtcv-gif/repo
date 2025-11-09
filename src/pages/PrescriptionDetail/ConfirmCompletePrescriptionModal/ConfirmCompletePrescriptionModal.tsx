import { Modal } from '@/components/ui';
import styles from './ConfirmCompletePrescriptionModal.module.scss';

interface ConfirmCompletePrescriptionModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export default function ConfirmCompletePrescriptionModal({
  open,
  onClose,
  onConfirm,
  isLoading = false
}: ConfirmCompletePrescriptionModalProps) {
  return (
    <Modal
      title='Xác nhận hoàn thành đơn thuốc'
      open={open}
      onCancel={onClose}
      onOk={onConfirm}
      okText='Xác nhận hoàn thành'
      cancelText='Huỷ'
      className={styles.modal}
      centered
      width={500}
      maskClosable={true}
      confirmLoading={isLoading}
    >
      <div className={styles.content}>
        <p className={styles.message}>
          Sau khi xác nhận, trạng thái đơn sẽ chuyển sang &quot;Hoàn thành&quot;.
        </p>
        <p className={styles.warning}>
          <strong>Lưu ý:</strong> Sau khi cập nhật, bạn <strong>không thể</strong> chỉnh sửa hoặc huỷ đơn thuốc này.
        </p>
      </div>
    </Modal>
  );
}

