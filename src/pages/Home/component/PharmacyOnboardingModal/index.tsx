import { Modal, Typography, message } from 'antd';
import React, { useCallback } from 'react';
import { useIntl } from 'react-intl';

import { BgUploadFile } from '@/assets/images';
import PharmacyOnboardingCard from '@/pages/Home/component/PharmacyOnboardingCard/index';

import styles from './PharmacyOnboardingModal.module.scss';

const { Text } = Typography;

export interface PharmacyOnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

export function PharmacyOnboardingModal({ open, onClose }: PharmacyOnboardingModalProps): React.ReactElement {
  const { formatMessage } = useIntl();

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  return (
    <Modal className={styles.modal} open={open} onCancel={handleClose} footer={null} centered destroyOnHidden>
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
