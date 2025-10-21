import { Checkbox, Form, Modal, Typography, message } from 'antd';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/button/button';
import { MODAL_TYPES } from '@/utils/constants';

import styles from './LoginModal.module.scss';

const { Title, Text } = Typography;

export default function LoginModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.LOGIN_MODAL;
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (values: { phone: string; password: string; rememberMe: boolean }) => {
    setLoading(true);

    try {
      // Fake API call - simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate successful login
      console.log('Login data:', values);

      // Show success message
      message.success('Đăng nhập thành công');

      // Close modal after success
      closeModal();
    } catch {
      message.error('Đăng nhập thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    closeModal();
    openModal(MODAL_TYPES.REGISTER_MODAL);
  };

  const handleForgotPassword = () => {
    // TODO: Implement forgot password logic
    console.log('Forgot password clicked');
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
    >
      <div className={styles.container}>
        {/* App Logo */}
        <div className={styles.logoContainer}>
          <AppLogo />
        </div>

        {/* Title */}
        <Title level={2} className={styles.title}>
          {formatMessage({ id: 'login_title' })}
        </Title>

        {/* Subtitle */}
        <Text className={styles.subtitle}>{formatMessage({ id: 'login_subtitle' })}</Text>

        {/* Form */}
        <Form
          form={form}
          onFinish={handleLogin}
          layout='vertical'
          className={styles.form}
          initialValues={{ rememberMe: false }}
        >
          {/* Phone Number Input */}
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
            <Input placeholder={formatMessage({ id: 'phone_number_placeholder' })} inputSize='large' />
          </Form.Item>

          {/* Password Input */}
          <Form.Item
            name='password'
            label={<Text className={styles.label}>{formatMessage({ id: 'password_label' })}</Text>}
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu' },
              { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự' }
            ]}
            className={styles.formItem}
          >
            <Input.Password placeholder={formatMessage({ id: 'password_placeholder' })} inputSize='large' />
          </Form.Item>

          {/* Remember Me and Forgot Password */}
          <div className={styles.optionsRow}>
            <Form.Item name='rememberMe' valuePropName='checked' className={styles.formItem}>
              <Checkbox className={styles.rememberMe}>{formatMessage({ id: 'remember_me' })}</Checkbox>
            </Form.Item>
            <Text className={styles.forgotPassword} onClick={handleForgotPassword}>
              {formatMessage({ id: 'forgot_password' })}
            </Text>
          </div>

          {/* Login Button */}
          <Form.Item className={styles.formItem}>
            <Button
              variant='filled'
              buttonSize='large'
              block
              htmlType='submit'
              loading={loading}
              className={styles.loginButton}
            >
              {formatMessage({ id: 'login_button' })}
            </Button>
          </Form.Item>

          {/* Register Button */}
          <Form.Item className={styles.formItem}>
            <Button
              variant='outlined'
              buttonSize='large'
              block
              onClick={handleRegister}
              className={styles.registerButton}
            >
              {formatMessage({ id: 'register_button' })}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Modal>
  );
}
