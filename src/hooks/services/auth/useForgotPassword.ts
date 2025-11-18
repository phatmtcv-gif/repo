import useSWRMutation from 'swr/mutation';

import { UsePostJSON, UsePutJSON } from '@/hooks/api';
import { ResetPasswordParams, SendOTPParams, VerifyOTPParams, VerifyOTPResponse } from '@/types/user';
import { ResponseBacSiOi } from '@/types/utils';

import { API_ENDPOINTS } from '../constants';

export const useSendOTP = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<ResponseBacSiOi<null> | null | undefined, Error, string, SendOTPParams>(
    API_ENDPOINTS.SEND_OTP,
    async (url: string, { arg }: { arg: SendOTPParams }) => {
      return postJSON<ResponseBacSiOi<null>>(url, arg);
    }
  );

  const sendOTP = async (params: SendOTPParams): Promise<ResponseBacSiOi<null> | null | undefined> => {
    const res = await originalTrigger(params);
    return res;
  };

  return {
    sendOTP,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useVerifyOTP = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<VerifyOTPResponse, Error, string, VerifyOTPParams>(
    API_ENDPOINTS.VERIFY_OTP,
    async (url: string, { arg }: { arg: VerifyOTPParams }) => {
      return postJSON<VerifyOTPResponse>(url, arg);
    }
  );

  const verifyOTP = async (params: VerifyOTPParams): Promise<VerifyOTPResponse> => {
    const res = await originalTrigger(params);
    return res;
  };

  return {
    verifyOTP,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useResetPassword = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<ResponseBacSiOi<null>, Error, string, ResetPasswordParams>(
    API_ENDPOINTS.RESET_PASSWORD,
    async (url: string, { arg }: { arg: ResetPasswordParams }) => {
      const { reset_token, ...body } = arg;
      const headers = reset_token
        ? { Authorization: `Bearer ${reset_token}`, 'Content-Type': 'application/json' }
        : undefined;
      return putJSON<ResponseBacSiOi<null>>(url, body, { headers });
    }
  );

  const resetPassword = async (params: ResetPasswordParams): Promise<ResponseBacSiOi<null>> => {
    const res = await originalTrigger(params);
    return res;
  };

  return {
    resetPassword,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
