import { Modal } from 'antd';
import React from 'react';

import { useGetRegisterModalAtom } from '@/atoms/registerModalAtom';
import { DoctorOnboardingModal } from '@/pages/Home/component/DoctorOnboardingModal/index';
import RegisterCard from '@/pages/Home/component/RegisterCard/index';
import type { RegisterRole } from '@/pages/Home/component/RegisterTabs/index';

import styles from './RegisterModal.module.scss';

export interface RegisterModalProps {
  initialRole?: RegisterRole;
}

export function RegisterModal({ initialRole = 'patient' }: RegisterModalProps): React.ReactElement {
  const [showDoctorStep, setShowDoctorStep] = React.useState(false);
  const { isVisibleRegisterModal, closeRegisterModal } = useGetRegisterModalAtom();

  return (
    <>
      <Modal
        className={styles.modal}
        open={isVisibleRegisterModal}
        onCancel={closeRegisterModal}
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
              closeRegisterModal();
              setShowDoctorStep(true);
            } else if (payload.role === 'patient') {
              // Close the register modal to allow RegisterSuccessModal to show
              closeRegisterModal();
            } else {
              // For pharmacy and other roles, just close the modal
              closeRegisterModal();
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
    </>
  );
}

export default RegisterModal;
