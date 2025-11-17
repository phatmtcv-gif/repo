import { Form, Modal, Typography } from 'antd';
import React, { useEffect } from 'react';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/button/button';
import { MODAL_TYPES } from '@/utils/constants';

import styles from './SetPasswordModal.module.scss';

const { Title, Text } = Typography;

interface SetPasswordModalProps {
  onConfirm?: (password: string) => Promise<boolean>;
  isLoading?: boolean;
}

const SetPasswordModal = ({ onConfirm, isLoading = false }: SetPasswordModalProps) => {
  const [form] = Form.useForm();
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.SET_PASSWORD_MODAL;

  const password = Form.useWatch('password', form);
  const confirmPassword = Form.useWatch('confirmPassword', form);

  useEffect(() => {
    if (isVisible) {
      form.resetFields();
    }
  }, [isVisible, form]);

  const handleSubmit = async (values: { password: string; confirmPassword: string }) => {
    if (onConfirm) {
      const success = await onConfirm(values.password);
      if (success) {
        closeModal();
        openModal(MODAL_TYPES.UPDATED_PASSWORD_SUCCESS_MODAL);
      }
    }
  };

  const isFormValid = password && confirmPassword && password === confirmPassword;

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

        <Title level={2} className={styles.title}>
          Thiết lập mật khẩu
        </Title>

        <Text className={styles.subtitle}>Tạo mật khẩu mới</Text>

        <Form form={form} onFinish={handleSubmit} layout='vertical' className={styles.form} name='setPasswordForm'>
          <Form.Item
            name='password'
            label={
              <Text className={styles.label}>
                Mật khẩu mới <span className={styles.required}>*</span>
              </Text>
            }
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu mới' },
              { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự' }
            ]}
            className={styles.formItem}
          >
            <Input.Password placeholder='Nhập mật khẩu mới của bạn' inputSize='large' autoComplete='new-password' />
          </Form.Item>

          <Form.Item
            name='confirmPassword'
            label={
              <Text className={styles.label}>
                Nhập lại Mật khẩu mới <span className={styles.required}>*</span>
              </Text>
            }
            dependencies={['password']}
            rules={[
              { required: true, message: 'Vui lòng nhập lại mật khẩu mới' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Mật khẩu không khớp'));
                }
              })
            ]}
            className={styles.formItem}
          >
            <Input.Password placeholder='Nhập lại mật khẩu mới của bạn' inputSize='large' autoComplete='new-password' />
          </Form.Item>

          <Form.Item className={styles.formItem}>
            <Button
              variant='filled'
              buttonSize='large'
              block
              htmlType='submit'
              disabled={!isFormValid || isLoading}
              loading={isLoading}
              className={styles.confirmButton}
            >
              Xác nhận
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Modal>
  );
};

export default SetPasswordModal;
