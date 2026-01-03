import { Modal, Typography } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { BgUploadFile } from '@/assets/images';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import { Button } from '@/components/ui';
import type { Role } from '@/types/user';
import { MODAL_TYPES, ROLES } from '@/utils/constants';

import styles from './NewRegisterSuccessModal.module.scss';

const { Text } = Typography;

interface RoleContent {
  prefixText: string;
  boldText: string;
  suffixText: string;
}

export default function NewRegisterSuccessModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal, openModal, registerRole } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.REGISTER_SUCCESS_MODAL;

  const getRoleContent = (role: Role | null): RoleContent => {
    switch (role) {
      case ROLES.PATIENT:
        return {
          prefixText: formatMessage({ id: 'register_activate_prefix' }),
          boldText: formatMessage({ id: 'register_patient_account_bold' }),
          suffixText: formatMessage({ id: 'register_patient_account_suffix' })
        };
      case ROLES.DOCTOR:
        return {
          prefixText: 'Để',
          boldText: formatMessage({ id: 'register_doctor_account_bold' }),
          suffixText: formatMessage({ id: 'register_doctor_account_suffix' })
        };
      case ROLES.PHARMACY:
        return {
          prefixText: 'Để',
          boldText: formatMessage({ id: 'register_pharmacy_account_bold' }),
          suffixText: formatMessage({ id: 'register_pharmacy_account_suffix' })
        };
      default:
        return {
          prefixText: formatMessage({ id: 'register_activate_prefix' }),
          boldText: formatMessage({ id: 'register_patient_account_bold' }),
          suffixText: formatMessage({ id: 'register_patient_account_suffix' })
        };
    }
  };

  const roleContent = getRoleContent(registerRole);

  const handleContinue = () => {
    closeModal();
    // If patient, open onboarding modal
    if (registerRole === ROLES.PATIENT) {
      openModal(MODAL_TYPES.PATIENT_ONBOARDING_MODAL);
    }
    // If doctor, open doctor onboarding modal
    if (registerRole === ROLES.DOCTOR) {
      openModal(MODAL_TYPES.DOCTOR_ONBOARDING_MODAL);
    }
    // If pharmacy, open pharmacy onboarding modal
    if (registerRole === ROLES.PHARMACY) {
      openModal(MODAL_TYPES.PHARMACY_ONBOARDING_MODAL);
    }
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
      closeIcon={<span className={styles.closeIcon}>✕</span>}
    >
      <div className={styles.header}>
        <div className={styles.logoTitleContainer}>
          <div className={styles.logo}>
            <AppLogo width={72} height={72} />
          </div>
          <div className={styles.title}>{formatMessage({ id: 'auth_register' })}</div>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.content}>
        <div className={styles.illustrationContainer}>
          <img src={BgUploadFile} alt={formatMessage({ id: 'congratulations_alt' })} className={styles.illustration} />
        </div>

        <Text className={styles.successTitle}>{formatMessage({ id: 'register_account_created_title' })}</Text>

        <Text className={styles.bodyText}>
          {roleContent.prefixText} <strong className={styles.boldText}>{roleContent.boldText}</strong>
          {roleContent.suffixText}
        </Text>

        <div className={styles.actions}>
          <Button variant='filled' buttonSize='large' block onClick={handleContinue}>
            <span className={styles.buttonText}>{formatMessage({ id: 'continue_button' })}</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
}
