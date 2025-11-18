import React, { useState } from 'react';

import { useResetPassword, useSendOTP, useVerifyOTP } from '@/hooks/services/auth/useForgotPassword';
import { Role } from '@/types/user';
import { getLocalStorage } from '@/utils';
import { ROLES, STORAGE_FORGOT_PASSWORD_ROLE } from '@/utils/constants';

import EnterVerificationCodeModal from './EnterVerificationCodeModal';
import PasswordUpdateSuccessModal from './PasswordUpdateSuccessModal';
import ResetPasswordModal from './ResetPasswordModal';
import SetPasswordModal from './SetPasswordModal';

const ForgotPassword = () => {
  const [phone, setPhone] = useState('');
  const [resetToken, setResetToken] = useState<string>('');

  const forgotPasswordRole = getLocalStorage<Role>(STORAGE_FORGOT_PASSWORD_ROLE, ROLES.PATIENT);

  const { sendOTP, isLoading: isSendingOTP } = useSendOTP();
  const { verifyOTP, isLoading: isVerifyingOTP } = useVerifyOTP();
  const { resetPassword, isLoading: isResettingPassword } = useResetPassword();

  const handleSendOTP = async (phoneNumber: string): Promise<boolean> => {
    try {
      const response = await sendOTP({
        phone: phoneNumber,
        role: forgotPasswordRole
      });
      if (response?.status === 200) {
        setPhone(phoneNumber);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to send OTP:', error);
      return false;
    }
  };

  const handleVerifyOTP = async (code: string) => {
    try {
      const response = await verifyOTP({
        otp: code,
        phone: phone,
        role: forgotPasswordRole
      });
      if (response?.data?.reset_token) {
        setResetToken(response.data.reset_token);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to verify OTP:', error);
      return false;
    }
  };

  const handleResetPassword = async (newPassword: string) => {
    try {
      const response = await resetPassword({
        new_password: newPassword,
        reset_token: resetToken
      });
      if (response?.status === 200) {
        // Success modal will be opened by SetPasswordModal
        return true;
      }
      return false;
    } catch (error) {
      // Error is already handled by useApiGlobalError
      console.error('Failed to reset password:', error);
      return false;
    }
  };

  const handleResendOTP = async () => {
    if (phone) {
      await handleSendOTP(phone);
    }
  };

  return (
    <>
      <ResetPasswordModal onNext={handleSendOTP} isLoading={isSendingOTP} />
      <EnterVerificationCodeModal
        phone={phone}
        onNext={handleVerifyOTP}
        onResend={handleResendOTP}
        isLoading={isVerifyingOTP}
      />
      <SetPasswordModal onConfirm={handleResetPassword} isLoading={isResettingPassword} />
      <PasswordUpdateSuccessModal />
    </>
  );
};

export default ForgotPassword;
