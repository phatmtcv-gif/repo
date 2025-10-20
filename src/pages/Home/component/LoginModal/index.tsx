import { Checkbox, Modal, Typography } from 'antd';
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

  const [formData, setFormData] = useState({
    phone: '',
    password: '',
    rememberMe: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLogin = () => {
    // TODO: Implement login logic
    console.log('Login data:', formData);
    closeModal();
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
        <div className={styles.form}>
          {/* Phone Number Input */}
          <div className={styles.inputGroup}>
            <Text className={styles.label}>{formatMessage({ id: 'phone_number_label' })}</Text>
            <Input
              placeholder={formatMessage({ id: 'phone_number_placeholder' })}
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              inputSize='large'
            />
          </div>

          {/* Password Input */}
          <div className={styles.inputGroup}>
            <Text className={styles.label}>{formatMessage({ id: 'password_label' })}</Text>
            <Input.Password
              placeholder={formatMessage({ id: 'password_placeholder' })}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              inputSize='large'
            />
          </div>

          {/* Remember Me and Forgot Password */}
          <div className={styles.optionsRow}>
            <Checkbox
              checked={formData.rememberMe}
              onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
              className={styles.rememberMe}
            >
              {formatMessage({ id: 'remember_me' })}
            </Checkbox>
            <Text className={styles.forgotPassword} onClick={handleForgotPassword}>
              {formatMessage({ id: 'forgot_password' })}
            </Text>
          </div>

          {/* Login Button */}
          <Button variant='filled' buttonSize='large' block onClick={handleLogin} className={styles.loginButton}>
            {formatMessage({ id: 'login_button' })}
          </Button>

          {/* Register Button */}
          <Button
            variant='outlined'
            buttonSize='large'
            block
            onClick={handleRegister}
            className={styles.registerButton}
          >
            {formatMessage({ id: 'register_button' })}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
