import { Form, Modal, Typography } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/button/button';
import { MODAL_TYPES } from '@/utils/constants';

import styles from './ResetPasswordModal.module.scss';

const { Text } = Typography;

interface ResetPasswordModalProps {
  onNext?: (phone: string) => Promise<boolean>;
  isLoading?: boolean;
}

const ResetPasswordModal = ({ onNext, isLoading = false }: ResetPasswordModalProps) => {
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.RESET_PASSWORD_MODAL;

  const handleSubmit = async (values: { phone: string }) => {
    if (onNext) {
      const success = await onNext(values.phone);
      if (success) {
        openModal(MODAL_TYPES.ENTER_VERIFICATION_CODE_MODAL);
      }
    }
  };

  return (
    <Modal
      className={styles.modal}
      open={isVisible}
      onCancel={closeModal}
      footer={null}
      centered
      width={474}
      destroyOnClose
      maskClosable={true}
      closable={true}
    >
      <div className={styles.container}>
        <div className={styles.logoContainer}>
          <AppLogo />
        </div>

        <h2 className={styles.title}>Đặt lại mật khẩu</h2>

        <Form form={form} onFinish={handleSubmit} layout='vertical' className={styles.form} name='resetPasswordForm'>
          <Form.Item
            name='phone'
            label={<Text className={styles.label}>{formatMessage({ id: 'phone_number_label' })}</Text>}
            rules={[
              { required: true, message: 'Vui lòng nhập số điện thoại' },
              { min: 10, message: 'Số điện thoại phải có ít nhất 10 ký tự' },
              { pattern: /^[0-9]+$/, message: 'Số điện thoại chỉ được chứa số' }
            ]}
            className={styles.formItem}
          >
            <Input
              type='tel'
              placeholder={formatMessage({ id: 'phone_number_placeholder' })}
              inputSize='large'
              autoComplete='tel'
            />
          </Form.Item>

          <Form.Item className={styles.formItem}>
            <Button
              variant='filled'
              buttonSize='large'
              block
              htmlType='submit'
              className={styles.nextButton}
              loading={isLoading}
              disabled={isLoading}
            >
              Tiếp theo
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Modal>
  );
};

export default ResetPasswordModal;
