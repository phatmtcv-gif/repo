import { Form } from 'antd';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';

import { useGetModalAtom } from '@/atoms/ModalAtom';
import { MODAL_TYPES } from '@/utils/constants';
import AppLogo from '@/components/AppLogo/AppLogo';
import { Button } from '@/components/ui';
import FormName from '@/pages/Home/component/FormName/index';
import FormPassword from '@/pages/Home/component/FormPassword/index';
import FormPhone from '@/pages/Home/component/FormPhone/index';
import RegisterTabs, { RegisterRole } from '@/pages/Home/component/RegisterTabs/index';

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

export function RegisterCard({ initialRole = 'patient', onSuccess }: RegisterCardProps): React.ReactElement {
  const [form] = Form.useForm<RegisterPayload>();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<RegisterRole>(initialRole ?? 'patient');
  const { formatMessage } = useIntl();
  const { openModal } = useGetModalAtom();

  const onFinish = async (values: RegisterPayload) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);

    // Show success modal specifically for Patient registration
    if (role === 'patient') {
      // First close the register modal by calling onSuccess
      onSuccess?.({ ...values, role });

      // Then show the success modal
      openModal(MODAL_TYPES.REGISTER_SUCCESS_MODAL);
    } else {
      // For doctor and pharmacy, call onSuccess directly without showing modal
      onSuccess?.({ ...values, role });
    }

    console.log({ ...values, role });
  };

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
        <RegisterTabs
          value={role}
          onChange={(nextRole) => {
            setRole(nextRole);
            form.resetFields();
          }}
        />
      </div>

      <Form form={form} layout='vertical' onFinish={onFinish} scrollToFirstError>
        <FormPhone />
        {role === 'pharmacy' ? (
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
        ) : (
          <FormName />
        )}
        <FormPassword />
        <Form.Item noStyle>
          <Button variant='filled' htmlType='submit' block size='large' loading={loading} style={{ height: '48px' }}>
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
