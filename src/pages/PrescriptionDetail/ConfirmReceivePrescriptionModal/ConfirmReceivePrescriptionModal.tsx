import { Modal } from 'antd';

import styles from './ConfirmReceivePrescriptionModal.module.scss';

interface ConfirmReceivePrescriptionModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmReceivePrescriptionModal({
  open,
  onCancel,
  onConfirm
}: ConfirmReceivePrescriptionModalProps) {
  return (
    <Modal
      title='Xác nhận tiếp nhận đơn thuốc'
      open={open}
      onCancel={onCancel}
      onOk={onConfirm}
      okText='Xác nhận tiếp nhận'
      cancelText='Hủy'
      className={styles.modal}
      centered
      maskClosable={true}
      okButtonProps={{ type: 'primary' }}
    >
      <div className={styles.content}>
        <p className={styles.description}>
          Sau khi xác nhận, hệ thống sẽ ghi nhận trạng thái và nhà thuốc sẽ bắt đầu xử lý đơn này.
        </p>
        <p className={styles.warning}>
          Lưu ý: Sau khi cập nhật, bạn <strong>không thể hoàn tác thao tác này</strong>.
        </p>
      </div>
    </Modal>
  );
}


