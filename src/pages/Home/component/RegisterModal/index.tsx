import { Modal } from 'antd';
import React from 'react';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import { DoctorOnboardingModal } from '@/pages/Home/component/DoctorOnboardingModal/index';
import { PharmacyOnboardingModal } from '@/pages/Home/component/PharmacyOnboardingModal/index';
import RegisterCard from '@/pages/Home/component/RegisterCard/index';
import type { RegisterRole } from '@/pages/Home/component/RegisterTabs/index';
import { MODAL_TYPES } from '@/utils/constants';

import styles from './RegisterModal.module.scss';

export interface RegisterModalProps {
  initialRole?: RegisterRole;
}

export function RegisterModal({ initialRole = 'patient' }: RegisterModalProps): React.ReactElement {
  const [showDoctorStep, setShowDoctorStep] = React.useState(false);
  const [showPharmacyStep, setShowPharmacyStep] = React.useState(false);
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const isVisibleRegisterModal = isVisibleModal === MODAL_TYPES.REGISTER_MODAL;

  return (
    <>
      <Modal
        className={styles.modal}
        open={isVisibleRegisterModal}
        onCancel={closeModal}
        footer={null}
        centered
        destroyOnHidden
        closable={true}
      >
        <RegisterCard
          initialRole={initialRole}
          onSuccess={(payload) => {
            if (payload.role === 'doctor') {
              // Close the register modal, then show the next step
              closeModal();
              setShowDoctorStep(true);
            } else if (payload.role === 'pharmacy') {
              // Close the register modal, then show the pharmacy onboarding step
              closeModal();
              setShowPharmacyStep(true);
            } else if (payload.role === 'patient') {
              // Close the register modal to allow RegisterSuccessModal to show
              closeModal();
            } else {
              // For other roles, just close the modal
              closeModal();
            }
          }}
        />
      </Modal>
      <DoctorOnboardingModal
        open={showDoctorStep}
        onClose={() => {
          setShowDoctorStep(false);
        }}
      />
      <PharmacyOnboardingModal
        open={showPharmacyStep}
        onClose={() => {
          setShowPharmacyStep(false);
        }}
      />
    </>
  );
}

export default RegisterModal;
