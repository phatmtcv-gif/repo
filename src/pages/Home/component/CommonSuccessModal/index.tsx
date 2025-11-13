import { Modal, Typography } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import Button from '@/components/ui/button/button';

import styles from './CommonSuccessModal.module.scss';

const { Title, Text } = Typography;

export interface CommonSuccessModalProps {
  modalType: string;
  illustration: string;
  illustrationAlt?: string;
  title: string;
  bodyText?: string;
  buttonText: string;
  buttonVariant?: 'filled' | 'outlined';
  onButtonClick?: () => void;
  width?: number;
  maskClosable?: boolean;
  type: 'register' | 'reset-password';
}

export default function CommonSuccessModal({
  modalType,
  illustration,
  illustrationAlt,
  title,
  bodyText,
  buttonText,
  buttonVariant = 'outlined',
  onButtonClick,
  width = 463,
  maskClosable = false,
  type
}: CommonSuccessModalProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const isVisible = isVisibleModal === modalType;

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      closeModal();
    }
  };

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={closeModal}
      footer={null}
      centered
      width={width}
      destroyOnClose
      maskClosable={maskClosable}
    >
      {type === 'reset-password' && (
        <div className={styles.logoContainer}>
          <AppLogo />
        </div>
      )}
      {type === 'register' && (
        <div className={styles.headerRegister}>
          <img
            src={illustration}
            alt={illustrationAlt || formatMessage({ id: 'congratulations_alt' })}
            className={styles.illustration}
          />
        </div>
      )}

      <Title level={3} className={styles.successTitle}>
        {title}
      </Title>

      {type === 'reset-password' && (
        <div className={styles.headerResetPassword} style={{ margin: '32px 0' }}>
          <img
            src={illustration}
            alt={illustrationAlt || formatMessage({ id: 'congratulations_alt' })}
            className={styles.illustration}
          />
        </div>
      )}

      {bodyText && <Text className={styles.bodyText}>{bodyText}</Text>}

      <div className={styles.actions}>
        <Button variant={buttonVariant} buttonSize='large' block onClick={handleButtonClick}>
          <span className={styles.buttonText}>{buttonText}</span>
        </Button>
      </div>
    </Modal>
  );
}
