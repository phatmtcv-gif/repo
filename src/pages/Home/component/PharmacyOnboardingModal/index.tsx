import { Modal, Typography, message } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { BgUploadFile } from '@/assets/images';
import PharmacyOnboardingCard from '@/pages/Home/component/PharmacyOnboardingCard/index';
import { ROUTES, SuccessPageTypes } from '@/utils';

import styles from './PharmacyOnboardingModal.module.scss';

const { Text } = Typography;

export interface PharmacyOnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

export function PharmacyOnboardingModal({ open, onClose }: PharmacyOnboardingModalProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [resetStep, setResetStep] = useState(false);
  const navigate = useNavigate();

  // Reset the step when modal opens
  useEffect(() => {
    if (open) {
      setResetStep(true);
      // Reset the reset flag after a short delay to allow the component to process it
      const timer = setTimeout(() => setResetStep(false), 100);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const handleClose = useCallback(() => {
    onClose();
    navigate(ROUTES.SUCCESS_BOOKING, { state: { type: SuccessPageTypes.PHARMACY_PROFILE } });
  }, [onClose, navigate]);

  return (
    <Modal
      className={styles.modal}
      open={open}
      bodyStyle={{ overflowY: 'auto', background: 'transparent' }}
      onCancel={handleClose}
      footer={null}
      centered
    >
      <div className={styles.header}>
        <img src={BgUploadFile} alt={formatMessage({ id: 'congratulations_alt' })} className={styles.bgUploadFile} />
      </div>

      <div className={styles.content}>
        <div className={styles.title}>{formatMessage({ id: 'account_created_successfully' })}</div>
        <Text className='text-gray-600 text-sm'>
          {formatMessage({ id: 'activate_pharmacy_account_prefix' })}{' '}
          <Text className={styles.boldText}>{formatMessage({ id: 'activate_pharmacy_account_bold' })}</Text>
          {formatMessage({ id: 'activate_pharmacy_account_suffix' })}
        </Text>
      </div>

      <PharmacyOnboardingCard
        reset={resetStep}
        onComplete={async () => {
          await new Promise((r) => setTimeout(r, 800));
          message.success(formatMessage({ id: 'submit_profile_success' }));
          handleClose();
        }}
      />
    </Modal>
  );
}

export default PharmacyOnboardingModal;
