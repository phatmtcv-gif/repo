import { Modal } from 'antd';
import React from 'react';

import RegisterCard from '../../../components/RegisterCard/RegisterCard';
import type { RegisterRole } from '../../../components/RegisterTabs/RegisterTabs';
import { DoctorOnboardingModal } from './DoctorOnboardingModal';
import styles from './RegisterModal.module.scss';

export interface RegisterModalProps {
  open: boolean;
  onClose: () => void;
  initialRole?: RegisterRole;
}

export function RegisterModal({ open, onClose, initialRole = 'doctor' }: RegisterModalProps): React.ReactElement {
  const [showDoctorStep, setShowDoctorStep] = React.useState(false);
  return (
    <>
      <Modal
        className={styles.modal}
        open={open}
        onCancel={onClose}
        footer={null}
        centered
        destroyOnHidden
        closable={true}
      >
        <div className={styles.body}>
          <RegisterCard
            initialRole={initialRole}
            onSuccess={(payload) => {
              if (payload.role === 'doctor') {
                // Close the register modal, then show the next step
                onClose();
                setShowDoctorStep(true);
              } else {
                onClose();
              }
            }}
          />
        </div>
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
