import { Checkbox, Form, Modal, Typography, message } from 'antd';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';

import { useMeAtom } from '@/atoms';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/button/button';
import { useGetMe, useLogin } from '@/hooks';
import { Role } from '@/types/user';
import { MODAL_TYPES, ROLES } from '@/utils/constants';

import RegisterTabs from '../RegisterTabs';
import styles from './LoginModal.module.scss';

const { Title, Text } = Typography;

export default function LoginModal(): React.ReactElement {
  const { formatMessage } = useIntl();
  const [role, setRole] = useState<Role>(ROLES.PATIENT);

  const [form] = Form.useForm();

  const { setMeInfo } = useMeAtom();
  const { isVisibleModal, closeModal, openModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.LOGIN_MODAL;

  const { login, isLoading } = useLogin();
  const getMeInfo = useGetMe();

  const handleChangeRole = (newRole: Role) => {
    setRole(newRole);
  };

  const handleLogin = async (values: { phone: string; password: string; rememberMe: boolean }) => {
    try {
      const res = await login({
        phone: values.phone,
        password: values.password,
        device_id: 'device 1',
        role
      });
      if (res?.access_token) {
        const meInfo = await getMeInfo();

        if (meInfo?.data) {
          setMeInfo(meInfo.data);
        }

        message.success('Đăng nhập thành công');
        closeModal();
      }
    } catch (error) {
      console.log('err', error);
      // Error handling is now done in the useLogin hook
    }
  };

  const handleRegister = () => {
    closeModal();
    openModal(MODAL_TYPES.REGISTER_MODAL);
  };

  const handleForgotPassword = () => {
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
          initialValues={{ rememberMe: false }}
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
            <Input type='tel' placeholder={formatMessage({ id: 'phone_number_placeholder' })} inputSize='large' />
          </Form.Item>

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
