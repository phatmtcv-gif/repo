import React, { useState } from 'react';

import EnterVerificationCodeModal from './EnterVerificationCodeModal';
import styles from './ForgotPassword.module.scss';
import PasswordUpdateSuccessModal from './PasswordUpdateSuccessModal';
import ResetPasswordModal from './ResetPasswordModal';
import SetPasswordModal from './SetPasswordModal';

const ForgotPassword = () => {
  const [phone, setPhone] = useState('');
  return (
    <div className={styles.forgotPassword}>
      <ResetPasswordModal
        onNext={(phone) => {
          setPhone(phone);
        }}
      />
      <EnterVerificationCodeModal
        phone={phone}
        onNext={(code) => {
          console.log(code);
        }}
      />
      <SetPasswordModal
        onConfirm={(password) => {
          console.log('New password:', password);
        }}
      />
      <PasswordUpdateSuccessModal />
    </div>
  );
};

export default ForgotPassword;
