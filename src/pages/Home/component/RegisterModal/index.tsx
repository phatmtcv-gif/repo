import { Modal } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import { MODAL_TYPES, ROLES } from '@/utils/constants';

import RegisterCard from './RegisterCard';
import styles from './RegisterModal.module.scss';
import { RegisterRole } from './RegisterTabs';

export interface RegisterModalProps {
  initialRole?: RegisterRole;
}

export function RegisterModal({ initialRole = ROLES.PATIENT }: RegisterModalProps): React.ReactElement {
  const [resetForm, setResetForm] = useState(false);
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisibleRegisterModal = isVisibleModal === MODAL_TYPES.REGISTER_MODAL;

  // Reset form when modal opens
  useEffect(() => {
    if (isVisibleRegisterModal) {
      setResetForm(true);
      // Reset the reset flag after a short delay to allow the component to process it
      const timer = setTimeout(() => setResetForm(false), 100);
      return () => clearTimeout(timer);
    }
  }, [isVisibleRegisterModal]);

  const handleSuccess = useCallback(
    (payload: { role: RegisterRole }) => {
      if (payload.role === 'doctor') {
        // Close the register modal, then show the doctor onboarding step
        closeModal();
        openModal(MODAL_TYPES.DOCTOR_ONBOARDING_MODAL);
      } else if (payload.role === 'pharmacy') {
        // Close the register modal, then show the pharmacy onboarding step
        closeModal();
        openModal(MODAL_TYPES.PHARMACY_ONBOARDING_MODAL);
      } else if (payload.role === 'patient') {
        // Close the register modal to allow RegisterSuccessModal to show
        closeModal();
      } else {
        // For other roles, just close the modal
        closeModal();
      }
    },
    [closeModal, openModal]
  );

  return (
    <>
      <Modal
        className={styles.modal}
        open={isVisibleRegisterModal}
        onCancel={closeModal}
        footer={null}
        centered
        closable={true}
      >
        <RegisterCard initialRole={initialRole} reset={resetForm} onSuccess={handleSuccess} />
      </Modal>
    </>
  );
}

export default RegisterModal;
