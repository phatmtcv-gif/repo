import { Form } from 'antd';
import React, { useCallback, useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import { Button } from '@/components/ui';
import { useRegisterDoctor, useRegisterPatient } from '@/hooks/services';
import { messageSuccess } from '@/hooks/utils/message';
import FormName from '@/pages/Home/component/FormName/index';
import FormPassword from '@/pages/Home/component/FormPassword/index';
import FormPhone from '@/pages/Home/component/FormPhone/index';
import RegisterTabs, { RegisterRole } from '@/pages/Home/component/RegisterTabs/index';
import type { RegisterDoctorParams, RegisterParams } from '@/types/user';
import { MODAL_TYPES, ROLES } from '@/utils/constants';

import styles from './RegisterCard.module.scss';

export interface RegisterPayload {
  role: RegisterRole;
  phone: string;
  fullName: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterCardProps {
  initialRole?: RegisterRole;
  onSuccess?: (payload: RegisterPayload & { role: RegisterRole }) => void;
}

// Custom hook for handling registration logic
function useRegistrationHandler(role: RegisterRole, onSuccess?: RegisterCardProps['onSuccess']) {
  const { openModal } = useGetModalAtom();

  const { registerPatient, isLoading: patientLoading } = useRegisterPatient();
  const { registerDoctor, isLoading: doctorLoading } = useRegisterDoctor();

  const isLoading = patientLoading || doctorLoading;

  const handleSubmit = useCallback(
    async (values: RegisterPayload) => {
      try {
        if (role === ROLES.PATIENT) {
          const registerData: RegisterParams = {
            phone: values.phone,
            password: values.password,
            full_name: values.fullName
          };

          await registerPatient(registerData);
          messageSuccess('Đăng ký thành công!', 'Tài khoản của bạn đã được tạo thành công');
          onSuccess?.({ ...values, role });
          openModal(MODAL_TYPES.REGISTER_SUCCESS_MODAL);
        } else if (role === ROLES.DOCTOR) {
          const registerData: RegisterDoctorParams = {
            phone: values.phone,
            password: values.password,
            full_name: values.fullName
          };

          await registerDoctor(registerData);
          messageSuccess('Đăng ký thành công!', 'Tài khoản bác sĩ của bạn đã được tạo thành công');
          onSuccess?.({ ...values, role });
        } else {
          onSuccess?.({ ...values, role });
        }
      } catch (error) {
        console.error('Registration failed:', error);
      }
    },
    [role, registerPatient, registerDoctor, onSuccess, openModal]
  );

  return { handleSubmit, isLoading };
}

// Component for rendering role-specific form fields
function RoleSpecificFields({ role }: { role: RegisterRole }) {
  const { formatMessage } = useIntl();

  if (role === 'pharmacy') {
    return (
      <>
        <FormName
          name='pharmacyName'
          label={formatMessage({ id: 'pharmacy_name' })}
          placeholder={formatMessage({ id: 'pharmacy_name_placeholder' })}
        />
        <FormName
          name='representative'
          label={formatMessage({ id: 'representative_label' })}
          placeholder={formatMessage({ id: 'representative_placeholder' })}
        />
      </>
    );
  }

  return <FormName />;
}

export function RegisterCard({ initialRole = ROLES.PATIENT, onSuccess }: RegisterCardProps): React.ReactElement {
  const [form] = Form.useForm<RegisterPayload>();
  const [role, setRole] = useState<RegisterRole>(initialRole);
  const { formatMessage } = useIntl();
  const { handleSubmit, isLoading } = useRegistrationHandler(role, onSuccess);

  const handleRoleChange = useCallback(
    (nextRole: RegisterRole) => {
      setRole(nextRole);
      form.resetFields();
    },
    [form]
  );

  return (
    <div
      className={styles.card}
      role='dialog'
      aria-modal='true'
      aria-label={formatMessage({ id: 'register_aria_label' })}
    >
      <div className={styles.header}>
        <div className={styles.logo}>
          <AppLogo />
        </div>
        <div className={styles.title}>{formatMessage({ id: 'auth_register' })}</div>
        <p className={styles.helper}>{formatMessage({ id: 'register_description' })}</p>
        <RegisterTabs value={role} onChange={handleRoleChange} />
      </div>

      <Form form={form} layout='vertical' onFinish={handleSubmit} scrollToFirstError>
        <FormPhone />
        <RoleSpecificFields role={role} />
        <FormPassword />
        <Form.Item noStyle>
          <Button variant='filled' htmlType='submit' block size='large' loading={isLoading} style={{ height: '48px' }}>
            {formatMessage({ id: 'auth_register' })}
          </Button>
        </Form.Item>
      </Form>
      <div className={styles.footer}>
        {formatMessage({ id: 'already_have_account' })}{' '}
        <a className={styles.loginLink} href='#'>
          {formatMessage({ id: 'auth_login' })}
        </a>
      </div>
    </div>
  );
}

export default RegisterCard;
