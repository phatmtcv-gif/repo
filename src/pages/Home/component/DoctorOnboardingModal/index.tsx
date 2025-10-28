import { Col, Modal, Row, Typography } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { BgUploadFile } from '@/assets/images';
import ProgressStep from '@/components/ProgressStep/ProgressStep';
import DoctorOnboardingCard from '@/pages/Home/component/DoctorOnboardingCard/index';
import { ROUTES, SuccessPageTypes } from '@/utils';

import styles from './DoctorOnboardingModal.module.scss';

const { Title } = Typography;

export interface DoctorOnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

export function DoctorOnboardingModal({ open, onClose }: DoctorOnboardingModalProps): React.ReactElement {
  const { formatMessage } = useIntl();
  const [percent, setCurrent] = useState(0);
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

  const handleNextStep = useCallback(() => {
    setCurrent(2);
  }, []);

  const handleClose = useCallback(() => {
    setCurrent(0); // Reset to initial value when closing
    onClose();
  }, [onClose]);

  const handleComplete = useCallback(() => {
    handleClose();
    navigate(ROUTES.SUCCESS_BOOKING, { state: { type: SuccessPageTypes.DOCTOR_PROFILE } });
  }, [handleClose, navigate]);

  return (
    <Modal className={styles.modal} open={open} onCancel={handleClose} footer={null} centered>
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
            <FormattedMessage
              id='activate_doctor_account'
              defaultMessage='To {boldText}, please upload your practice certificate and related documents to activate the account.'
              values={{
                boldText: (
                  <strong key={'activate_doctor_account_bold'} className='font-bold'>
                    {formatMessage({ id: 'activate_doctor_account_bold' })}
                  </strong>
                )
              }}
            />
          </>
        ) : (
          <Title level={3} className={`${styles.title} !mb-2 !text-gray-900`}>
            {formatMessage({ id: 'supplement_professional_profile' })}
          </Title>
        )}
      </div>

      <DoctorOnboardingCard reset={resetStep} onNextStep={handleNextStep} onComplete={handleComplete} />
    </Modal>
  );
}

export default DoctorOnboardingModal;
