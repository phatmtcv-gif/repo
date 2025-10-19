import { Modal, Typography } from 'antd';
import React from 'react';

import { BgUploadFile } from '@/assets/images';
import { useRegisterSuccessModalAtom } from '@/atoms/registerSuccessModalAtom';
import Button from '@/components/ui/button/button';

import styles from './SuccessRegisterModal.module.scss';

const { Title } = Typography;

export default function RegisterSuccessModal(): React.ReactElement {
  const { modalState, closeRegisterSuccessModal } = useRegisterSuccessModalAtom();

  return (
    <Modal
      className={styles.modal}
      open={modalState.isVisible}
      onCancel={closeRegisterSuccessModal}
      footer={null}
      centered
      width={463}
      destroyOnClose
      maskClosable={false}
    >
      {/* Illustration */}
      <div className={styles.header}>
        <img src={BgUploadFile} alt='Chúc mừng' className={styles.bgUploadFile} />
      </div>

      {/* Success Message */}
      <Title level={3} className={styles.successTitle}>
        Chúc mừng bạn đã đăng ký thành công tài khoản trên Bacsioi
      </Title>

      {/* Close Button */}
      <div className={styles.actions}>
        <Button variant='outlined' buttonSize='large' block onClick={closeRegisterSuccessModal}>
          <span className={styles.buttonText}>Đóng</span>
        </Button>
      </div>
    </Modal>
  );
}
