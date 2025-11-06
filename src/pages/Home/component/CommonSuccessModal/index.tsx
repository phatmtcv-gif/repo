import { Modal, Typography } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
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
  maskClosable = false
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
      {/* Illustration */}
      <div className={styles.header}>
        <img
          src={illustration}
          alt={illustrationAlt || formatMessage({ id: 'congratulations_alt' })}
          className={styles.illustration}
        />
      </div>

      {/* Success Message */}
      <Title level={3} className={styles.successTitle}>
        {title}
      </Title>

      {/* Body Text (for new UI) */}
      {bodyText && (
        <Text className={styles.bodyText}>
          {bodyText}
        </Text>
      )}

      {/* Action Button */}
      <div className={styles.actions}>
        <Button variant={buttonVariant} buttonSize='large' block onClick={handleButtonClick}>
          <span className={styles.buttonText}>{buttonText}</span>
        </Button>
      </div>
    </Modal>
  );
}

