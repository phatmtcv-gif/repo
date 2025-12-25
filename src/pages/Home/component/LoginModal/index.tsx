import { Checkbox, Form, Modal, Typography, message } from 'antd';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/button/button';
import { useLogin } from '@/hooks';
import { Role } from '@/types/user';
import {
  MODAL_TYPES,
  ROLES,
  STORAGE_FORGOT_PASSWORD_ROLE,
  STORAGE_REMEMBER_ME,
  getLocalStorage,
  removeLocalStorage,
  setLocalStorage
} from '@/utils';
import type { RememberMeData } from '@/utils/storage';

import RegisterTabs from '../RegisterModal/RegisterTabs';
import styles from './LoginModal.module.scss';

const { Title, Text } = Typography;

export default function LoginModal(): React.ReactElement {
  const { formatMessage } = useIntl();

  const [form] = Form.useForm();

  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.LOGIN_MODAL;
  const [role, setRole] = useState<Role>(ROLES.PATIENT);
  const { login, isLoading } = useLogin();

  // Load saved remember me data when modal opens
  useEffect(() => {
    if (isVisible) {
      const rememberedData = getLocalStorage<RememberMeData | null>(STORAGE_REMEMBER_ME, null);
      if (rememberedData) {
        form.setFieldsValue({
          phone: rememberedData.phone,
          rememberMe: true
        });
        setRole(rememberedData.role as Role);
      } else {
        form.setFieldsValue({
          phone: '',
          rememberMe: false
        });
      }
    }
  }, [isVisible, form]);

  const handleChangeRole = (newRole: Role) => {
    setRole(newRole);
  };

  const handleLogin = async (values: { phone: string; password: string; rememberMe: boolean }) => {
    try {
      await login({
        phone: values.phone,
        password: values.password,
        device_id: 'device 1',
        role
      });

      // Handle remember me: save phone and role if checked, remove if unchecked
      if (values.rememberMe) {
        setLocalStorage<RememberMeData>(STORAGE_REMEMBER_ME, {
          phone: values.phone,
          role
        });
      } else {
        removeLocalStorage(STORAGE_REMEMBER_ME);
      }

      message.success('Đăng nhập thành công');
      closeModal();
    } catch {
      // Error handling is now done in the useLogin hook
    }
  };

  const handleRegister = () => {
    closeModal();
    openModal(MODAL_TYPES.REGISTER_MODAL);
  };

  const handleForgotPassword = () => {
    setLocalStorage(STORAGE_FORGOT_PASSWORD_ROLE, role);
    openModal(MODAL_TYPES.RESET_PASSWORD_MODAL);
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
        <div className={styles.logoContainer}>
          <AppLogo />
        </div>

        <Title level={2} className={styles.title}>
          {formatMessage({ id: 'login_title' })}
        </Title>

        <Text className={styles.subtitle}>{formatMessage({ id: 'login_subtitle' })}</Text>

        <Form
          form={form}
          onFinish={handleLogin}
          layout='vertical'
          className={styles.form}
          name='loginForm'
          id='loginForm'
        >
          <RegisterTabs value={role} onChange={handleChangeRole} />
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
              autoComplete='username'
              id='login-phone'
              name='phone'
            />
          </Form.Item>

          <Form.Item
            name='password'
            label={<Text className={styles.label}>{formatMessage({ id: 'password_label' })}</Text>}
            rules={[
              { required: true, message: formatMessage({ id: 'password_required' }) },
              { min: 8, message: formatMessage({ id: 'password_min_length' }) },
              {
                validator: (_, value: string) => {
                  if (!value) return Promise.resolve(); // required rule handles empty

                  // Must contain both letters and numbers (special characters allowed)
                  const hasLetter = /[A-Za-z]/.test(value);
                  const hasNumber = /[0-9]/.test(value);
                  if (!hasLetter || !hasNumber) {
                    return Promise.reject(new Error('Mật khẩu phải chứa cả chữ và số'));
                  }

                  return Promise.resolve();
                }
              }
            ]}
            className={styles.formItem}
          >
            <Input.Password
              placeholder={formatMessage({ id: 'password_placeholder' })}
              inputSize='large'
              autoComplete='current-password'
              id='login-password'
              name='password'
            />
          </Form.Item>

          <div className={styles.optionsRow}>
            <Form.Item name='rememberMe' valuePropName='checked' className={styles.formItem}>
              <Checkbox className={styles.rememberMe}>{formatMessage({ id: 'remember_me' })}</Checkbox>
            </Form.Item>
            <Text className={styles.forgotPassword} onClick={handleForgotPassword}>
              {formatMessage({ id: 'forgot_password' })}
            </Text>
          </div>

          <Form.Item className={styles.formItem}>
            <Button
              variant='filled'
              buttonSize='large'
              block
              htmlType='submit'
              loading={isLoading}
              className={styles.loginButton}
            >
              {formatMessage({ id: 'login_button' })}
            </Button>
          </Form.Item>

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
