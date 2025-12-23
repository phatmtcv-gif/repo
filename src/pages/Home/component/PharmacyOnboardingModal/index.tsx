import { Modal } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import { MODAL_TYPES } from '@/utils';

import PharmacyOnboardingCard from './PharmacyOnboardingCard';
import styles from './PharmacyOnboardingModal.module.scss';

export function PharmacyOnboardingModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.PHARMACY_ONBOARDING_MODAL;
  const [resetStep, setResetStep] = useState(false);

  // Reset the step when modal opens
  useEffect(() => {
    if (isVisible) {
      setResetStep(true);
      // Reset the reset flag after a short delay to allow the component to process it
      const timer = setTimeout(() => setResetStep(false), 100);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  const handleClose = useCallback(() => {
    closeModal();
  }, [closeModal]);

  const handleComplete = useCallback(() => {
    closeModal();
    openModal(MODAL_TYPES.PHARMACY_ONBOARDING_SUCCESS_MODAL);
  }, [closeModal, openModal]);

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={handleClose}
      footer={null}
      centered
      width={500}
      destroyOnClose
      maskClosable={false}
      closeIcon={<span className={styles.closeIcon}>✕</span>}
    >
      <div className={styles.header}>
        <div className={styles.logoTitleContainer}>
          <div className={styles.logo}>
            <AppLogo width={48} height={48} />
          </div>
          <div className={styles.title}>{formatMessage({ id: 'pharmacy_onboarding_title' })}</div>
        </div>
      </div>

      <div className={styles.divider} />

      <PharmacyOnboardingCard reset={resetStep} onComplete={handleComplete} />
    </Modal>
  );
}

export default PharmacyOnboardingModal;
