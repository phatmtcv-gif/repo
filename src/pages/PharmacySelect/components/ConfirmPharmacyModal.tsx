import { Modal, Typography } from 'antd';
import React from 'react';

import styles from './ConfirmPharmacyModal.module.scss';

interface Props {
  open: boolean;
  onCancel: () => void;
  pharmacy: {
    id: number;
    name: string;
  };
}

const ConfirmPharmacyModal: React.FC<Props> = ({ open, onCancel, pharmacy }) => {
  return (
    <Modal
      title='Xác nhận chọn nhà thuốc'
      open={open}
      onCancel={onCancel}
      onOk={() => alert('Đã xác nhận chọn nhà thuốc!')}
      okText='Xác nhận'
      cancelText='Hủy'
      centered
      className={styles.modal}
    >
      <Typography.Paragraph>
        Sau khi xác nhận, đơn thuốc sẽ được gửi ngay đến <span className={styles.highlight}>{pharmacy.name}</span>.
      </Typography.Paragraph>
      <Typography.Paragraph>
        Sau khi xác nhận, đơn thuốc sẽ được chuyển trực tiếp để nhà thuốc chuẩn bị thuốc cho bệnh nhân.
      </Typography.Paragraph>
    </Modal>
  );
};

export default ConfirmPharmacyModal;
