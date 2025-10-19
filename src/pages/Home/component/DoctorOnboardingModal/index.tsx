import { Col, Modal, Row, Typography, message } from 'antd';
import React, { useCallback, useState } from 'react';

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
  const [percent, setCurrent] = useState(0);

  const handleNextStep = useCallback(() => {
    setCurrent(2);
  }, []);

  return (
    <Modal className={styles.modal} open={open} onCancel={onClose} footer={null} centered destroyOnHidden>
      <div className={styles.header}>
        <img src={BgUploadFile} alt='Chúc mừng' className={styles.bgUploadFile} />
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
        <Title level={3} className={`${styles.title} !mb-2 !text-gray-900`}>
          Tài khoản của bạn đã được tạo thành công
        </Title>
        <Text className='text-gray-600 text-sm'>
          Để <Text className={styles.boldText}>kích hoạt tài khoản bác sĩ</Text>, vui lòng tải lên chứng chỉ hành nghề
          và giấy tờ liên quan để kích hoạt tài khoản
        </Text>
      </div>

      <DoctorOnboardingCard
        onNextStep={handleNextStep}
        onComplete={async () => {
          await new Promise((r) => setTimeout(r, 800));
          message.success('Gửi hồ sơ thành công');
          onClose();
        }}
      />
    </Modal>
  );
}

export default DoctorOnboardingModal;
