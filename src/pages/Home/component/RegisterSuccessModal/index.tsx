import { Modal, Typography } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { BgUploadFile } from '@/assets/images';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import Button from '@/components/ui/button/button';
import { MODAL_TYPES } from '@/utils/constants';

import styles from './SuccessRegisterModal.module.scss';

const { Title } = Typography;

export default function RegisterSuccessModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.REGISTER_SUCCESS_MODAL;

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={closeModal}
      footer={null}
      centered
      width={463}
      destroyOnClose
      maskClosable={false}
    >
      {/* Illustration */}
      <div className={styles.header}>
        <img src={BgUploadFile} alt={formatMessage({ id: 'congratulations_alt' })} className={styles.bgUploadFile} />
      </div>

      {/* Success Message */}
      <Title level={3} className={styles.successTitle}>
        {formatMessage({ id: 'register_success_title' })}
      </Title>

      {/* Close Button */}
      <div className={styles.actions}>
        <Button variant='outlined' buttonSize='large' block onClick={closeModal}>
          <span className={styles.buttonText}>{formatMessage({ id: 'close_button' })}</span>
        </Button>
      </div>
    </Modal>
  );
}
