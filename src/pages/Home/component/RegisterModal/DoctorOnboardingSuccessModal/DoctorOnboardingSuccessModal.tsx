import { Modal, Typography } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { DoctorUpdateSuccess } from '@/assets/images';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import { Button } from '@/components/ui';
import { MODAL_TYPES } from '@/utils/constants';
import { ROUTES } from '@/utils/pathRoutes';

import styles from './DoctorOnboardingSuccessModal.module.scss';

const { Text } = Typography;

export default function DoctorOnboardingSuccessModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const navigate = useNavigate();
  const isVisible = isVisibleModal === MODAL_TYPES.DOCTOR_ONBOARDING_SUCCESS_MODAL;

  const handleBackToHome = () => {
    closeModal();
    navigate(ROUTES.HOME);
  };

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={closeModal}
      footer={null}
      centered
      width={360}
      destroyOnClose
      maskClosable={false}
      closable={false}
    >
      <div className={styles.content}>
        <div className={styles.illustrationContainer}>
          <img
            src={DoctorUpdateSuccess}
            alt={formatMessage({ id: 'congratulations_alt' })}
            className={styles.illustration}
          />
        </div>

        <div className={styles.divider} />

        <Text className={styles.mainTitle}>{formatMessage({ id: 'doctor_onboarding_success_message' })}</Text>

        <div className={styles.messageBox}>
          <Text className={styles.subText}>{formatMessage({ id: 'doctor_onboarding_success_sub_message' })}</Text>
        </div>

        <div className={styles.actions}>
          <Button variant='outlined' buttonSize='large' block onClick={handleBackToHome}>
            <span className={styles.buttonText}>{formatMessage({ id: 'doctor_onboarding_success_button' })}</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
}