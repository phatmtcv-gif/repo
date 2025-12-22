import { Modal } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import { MODAL_TYPES, ROLES } from '@/utils/constants';

import PatientOnboardingModal from './PatientOnboardingModal';
import RegisterCard from './RegisterCard';
import styles from './RegisterModal.module.scss';
import RegisterSuccessModal from './RegisterSuccessModal';
import { RegisterRole } from './RegisterTabs';
import { setJustRegistered } from './DoctorOnboardingSuccessModal/DoctorOnboardingSuccessModal';

export interface RegisterModalProps {
  initialRole?: RegisterRole;
}

export function RegisterModal({ initialRole = ROLES.PATIENT }: RegisterModalProps): React.ReactElement {
  const [resetForm, setResetForm] = useState(false);
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisibleRegisterModal = isVisibleModal === MODAL_TYPES.REGISTER_MODAL;

  useEffect(() => {
    if (isVisibleRegisterModal) {
      setResetForm(true);
      const timer = setTimeout(() => setResetForm(false), 100);
      return () => clearTimeout(timer);
    }
  }, [isVisibleRegisterModal]);

  const handleSuccess = useCallback(
    (payload: { role: RegisterRole }) => {
      setJustRegistered(true);
      if (payload.role === 'doctor') {
        closeModal();
        openModal(MODAL_TYPES.DOCTOR_ONBOARDING_MODAL);
      } else if (payload.role === 'pharmacy') {
        closeModal();
        openModal(MODAL_TYPES.PHARMACY_ONBOARDING_MODAL);
      } else if (payload.role === 'patient') {
        closeModal();
      } else {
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
      <RegisterSuccessModal />
      <PatientOnboardingModal />
    </>
  );
}

export default RegisterModal;
