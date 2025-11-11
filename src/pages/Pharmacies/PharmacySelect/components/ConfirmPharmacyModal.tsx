import { Typography } from 'antd';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Modal } from '@/components/ui';
import { PharmacyProfile } from '@/types/user';
import { ROUTES, SuccessPageTypes } from '@/utils';

import styles from './ConfirmPharmacyModal.module.scss';

interface Props {
  open: boolean;
  onCancel: () => void;
  pharmacy: PharmacyProfile;
}

const ConfirmPharmacyModal: React.FC<Props> = ({ open, onCancel, pharmacy }) => {
  const navigate = useNavigate();
  const handleConfirmModal = () => {
    navigate(ROUTES.SUCCESS_BOOKING, {
      state: {
        type: SuccessPageTypes.PHARMACY_PRESCRIPTION
      }
    });
  };

  return (
    <Modal
      title='Xác nhận chọn nhà thuốc'
      open={open}
      onCancel={onCancel}
      onOk={handleConfirmModal}
      okText='Xác nhận'
      cancelText='Hủy'
      centered
      className={styles.modal}
    >
      <Typography.Paragraph>
        Sau khi xác nhận, đơn thuốc sẽ được gửi ngay đến{' '}
        <span className={styles.highlight}>{pharmacy.pharmacy_name}</span>.
      </Typography.Paragraph>
      <Typography.Paragraph>
        Sau khi xác nhận, đơn thuốc sẽ được chuyển trực tiếp để nhà thuốc chuẩn bị thuốc cho bệnh nhân.
      </Typography.Paragraph>
    </Modal>
  );
};

export default ConfirmPharmacyModal;
