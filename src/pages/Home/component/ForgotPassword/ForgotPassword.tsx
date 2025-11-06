import React, { useState } from 'react';

import EnterVerificationCodeModal from './EnterVerificationCodeModal';
import PasswordUpdateSuccessModal from './PasswordUpdateSuccessModal';
import ResetPasswordModal from './ResetPasswordModal';
import SetPasswordModal from './SetPasswordModal';

const ForgotPassword = () => {
  const [phone, setPhone] = useState('');
  return (
    <>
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
    </>
  );
};

export default ForgotPassword;
