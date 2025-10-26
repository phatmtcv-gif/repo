import { Modal } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import { DoctorOnboardingModal } from '@/pages/Home/component/DoctorOnboardingModal/index';
import { PharmacyOnboardingModal } from '@/pages/Home/component/PharmacyOnboardingModal/index';
import RegisterCard from '@/pages/Home/component/RegisterCard/index';
import type { RegisterRole } from '@/pages/Home/component/RegisterTabs/index';
import { MODAL_TYPES, ROLES } from '@/utils/constants';

import styles from './RegisterModal.module.scss';

export interface RegisterModalProps {
  initialRole?: RegisterRole;
}

export function RegisterModal({ initialRole = ROLES.PATIENT }: RegisterModalProps): React.ReactElement {
  const [resetForm, setResetForm] = useState(false);
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisibleRegisterModal = isVisibleModal === MODAL_TYPES.REGISTER_MODAL;
  const isVisibleDoctorModal = isVisibleModal === MODAL_TYPES.DOCTOR_ONBOARDING_MODAL;
  const isVisiblePharmacyModal = isVisibleModal === MODAL_TYPES.PHARMACY_ONBOARDING_MODAL;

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
      <DoctorOnboardingModal open={isVisibleDoctorModal} onClose={closeModal} />
      <PharmacyOnboardingModal open={isVisiblePharmacyModal} onClose={closeModal} />
    </>
  );
}

export default RegisterModal;
