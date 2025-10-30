import { Form } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import AppLogo from '@/components/AppLogo/AppLogo';
import { Button } from '@/components/ui';
import { useRegisterDoctor, useRegisterPatient, useRegisterPharmacy } from '@/hooks/services';
import { messageError, messageSuccess } from '@/hooks/utils/message';
import FormName from '@/pages/Home/component/FormName/index';
import FormPassword from '@/pages/Home/component/FormPassword/index';
import FormPhone from '@/pages/Home/component/FormPhone/index';
import RegisterTabs, { RegisterRole } from '@/pages/Home/component/RegisterTabs/index';
import type { RegisterParams, RegisterPharmacyParams } from '@/types/user';
import { MODAL_TYPES, ROLES } from '@/utils/constants';

import styles from './RegisterCard.module.scss';

export interface RegisterPayload {
  role: RegisterRole;
  phone: string;
  fullName: string;
  password: string;
  confirmPassword: string;
  pharmacyName?: string;
  representative?: string;
}

export interface RegisterCardProps {
  initialRole?: RegisterRole;
  onSuccess?: (payload: RegisterPayload & { role: RegisterRole }) => void;
  reset?: boolean; // Add reset prop to trigger form reset
}

// Custom hook for handling registration logic
function useRegistrationHandler(role: RegisterRole, onSuccess?: RegisterCardProps['onSuccess']) {
  const { openModal } = useGetModalAtom();

  const { registerPatient, isLoading: patientLoading } = useRegisterPatient();
  const { registerDoctor, isLoading: doctorLoading } = useRegisterDoctor();
  const { registerPharmacy, isLoading: pharmacyLoading } = useRegisterPharmacy();

  const isLoading = patientLoading || doctorLoading || pharmacyLoading;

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
          const registerData: RegisterParams = {
            phone: values.phone,
            password: values.password,
            full_name: values.fullName
          };

          await registerDoctor(registerData);
          messageSuccess('Đăng ký thành công!', 'Tài khoản bác sĩ của bạn đã được tạo thành công');
          onSuccess?.({ ...values, role });
        } else if (role === 'pharmacy') {
          const registerData: RegisterPharmacyParams = {
            phone: values.phone,
            password: values.password,
            pharmacy_name: values.pharmacyName || '',
            pharmacy_representative: values.representative || ''
          };

          await registerPharmacy(registerData);
          messageSuccess('Đăng ký thành công!', 'Tài khoản nhà thuốc của bạn đã được tạo thành công');
          onSuccess?.({ ...values, role });
        }
      } catch {
        messageError('Đăng ký thành bại!', 'Tạo tài khoản không thành công');
        // Error handled by hooks
      }
    },
    [role, registerPatient, registerDoctor, registerPharmacy, onSuccess, openModal]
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
          requiredMessageId='pharmacy_name_required'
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

export function RegisterCard({
  initialRole = ROLES.PATIENT,
  onSuccess,
  reset = false
}: RegisterCardProps): React.ReactElement {
  const [form] = Form.useForm<RegisterPayload>();
  const [role, setRole] = useState<RegisterRole>(initialRole);
  const { formatMessage } = useIntl();
  const { handleSubmit, isLoading } = useRegistrationHandler(role, onSuccess);

  const { openModal } = useGetModalAtom();

  // Reset form when reset prop changes to true
  useEffect(() => {
    if (reset) {
      form.resetFields();
      setRole(initialRole); // Reset to initial role
    }
  }, [reset, form, initialRole]);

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
        <a className={styles.loginLink} onClick={() => openModal(MODAL_TYPES.LOGIN_MODAL)}>
          {formatMessage({ id: 'auth_login' })}
        </a>
      </div>
    </div>
  );
}

export default RegisterCard;
