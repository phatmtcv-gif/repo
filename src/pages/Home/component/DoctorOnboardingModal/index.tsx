import { Col, Modal, Row, Typography, message } from 'antd';
import React, { useCallback, useState } from 'react';
import { useIntl } from 'react-intl';

import { BgUploadFile } from '@/assets/images';
import ProgressStep from '@/components/ProgressStep/ProgressStep';
import DoctorOnboardingCard from '@/pages/Home/component/DoctorOnboardingCard/index';

import styles from './DoctorOnboardingModal.module.scss';

const { Title, Text } = Typography;

export interface DoctorOnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

export function DoctorOnboardingModal({ open, onClose }: DoctorOnboardingModalProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [percent, setCurrent] = useState(0);

  const handleNextStep = useCallback(() => {
    setCurrent(2);
  }, []);

  const handleClose = useCallback(() => {
    setCurrent(0); // Reset to initial value when closing
    onClose();
  }, [onClose]);

  return (
    <Modal className={styles.modal} open={open} onCancel={handleClose} footer={null} centered destroyOnHidden>
      <div className={styles.header}>
        <img src={BgUploadFile} alt={formatMessage({ id: 'congratulations_alt' })} className={styles.bgUploadFile} />
      </div>
      <Row gutter={4}>
        <Col>
          <ProgressStep className={styles.progress} current={2} total={2} />
        </Col>
        <Col>
          <ProgressStep className={styles.progress} current={percent} total={2} />
        </Col>
      </Row>

      <div className={styles.content}>
        {percent === 0 ? (
          <>
            <Title level={3} className={`${styles.title} !mb-2 !text-gray-900`}>
              {formatMessage({ id: 'account_created_successfully' })}
            </Title>
            <Text className='text-gray-600 text-sm'>
              {formatMessage({ id: 'activate_doctor_account_prefix' })}{' '}
              <Text className={styles.boldText}>{formatMessage({ id: 'activate_doctor_account_bold' })}</Text>
              {formatMessage({ id: 'activate_doctor_account_suffix' })}
            </Text>
          </>
        ) : (
          <Title level={3} className={`${styles.title} !mb-2 !text-gray-900`}>
            {formatMessage({ id: 'supplement_professional_profile' })}
          </Title>
        )}
      </div>

      <DoctorOnboardingCard
        onNextStep={handleNextStep}
        onComplete={async () => {
          await new Promise((r) => setTimeout(r, 800));
          message.success(formatMessage({ id: 'submit_profile_success' }));
          handleClose();
        }}
      />
    </Modal>
  );
}

export default DoctorOnboardingModal;
