import { Col, Modal, Row, Typography, message } from 'antd';
import React, { useCallback, useState } from 'react';

import { BgUploadFile } from '../../../assets/images';
import ProgressStep from '../../../components/ProgressStep/ProgressStep';
import DoctorOnboardingCard from './DoctorOnboardingCard';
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
      <Row justify={'start'} gutter={6} style={{ width: '50%' }}>
        <Col span={12}>
          <ProgressStep current={2} total={2} />
        </Col>
        <Col span={12}>
          <ProgressStep current={percent} total={2} />
        </Col>
      </Row>

      <div className='text-center space-y-3 py-6'>
        <Title level={3} className='!mb-2 !text-gray-900 !font-semibold'>
          Tài khoản của bạn đã được tạo thành công
        </Title>
        <Text className='text-gray-600 text-sm'>
          Để <Text strong>kích hoạt tài khoản bác sĩ</Text>, vui lòng tải lên chứng chỉ hành nghề và giấy tờ liên quan để
          kích hoạt tài khoản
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
