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

// Global flag to track if user just registered in this session
let justRegistered = false;

export const setJustRegistered = (value: boolean) => {
  justRegistered = value;
};

export const getJustRegistered = () => justRegistered;

const { Text } = Typography;

export default function DoctorOnboardingSuccessModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const navigate = useNavigate();

  // Check for both doctor and pharmacy success modals
  const isDoctorSuccess = isVisibleModal === MODAL_TYPES.DOCTOR_ONBOARDING_SUCCESS_MODAL;
  const isPharmacySuccess = isVisibleModal === MODAL_TYPES.PHARMACY_ONBOARDING_SUCCESS_MODAL;
  const isVisible = isDoctorSuccess || isPharmacySuccess;

  // Determine which message to show based on modal type
  const mainMessage = isPharmacySuccess
    ? formatMessage({ id: 'pharmacy_onboarding_success_message' })
    : formatMessage({ id: 'doctor_onboarding_success_message' });

  const handleBackToHome = () => {
    // Set global flag to prevent approval modal from showing immediately after registration
    // setJustRegistered(true);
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

        <Text className={styles.mainTitle}>{mainMessage}</Text>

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
