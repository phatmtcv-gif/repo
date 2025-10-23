import useSWRMutation from 'swr/mutation';

import { PATIENT_SERVICES } from '@/hooks/services';
import { messageError, messageSuccess } from '@/hooks/utils/message';
import { postJSON } from '@/utils';

import type { IApiErrorResponse, IPatientRegisterResponse } from '@dto';
import type { IPatientRegisterRequest } from '@request';

interface UsePatientRegisterReturn {
  registerPatient: (data: IPatientRegisterRequest) => Promise<IPatientRegisterResponse>;
  isLoading: boolean;
  error: IApiErrorResponse | null;
  isMutating: boolean;
}

// Helper function to extract error message with priority
function getErrorMessage(errorResponse: IApiErrorResponse): string {
  console.log('Server error response:', errorResponse);

  // Priority order based on actual server response structure
  return (
    errorResponse?.message || // "Oops! Looks like we stumbled upon an error..."
    errorResponse?.reason || // "ERR_SYSTEM"
    errorResponse?.metadata || // "ERROR: duplicate key value violates unique constraint..."
    errorResponse?.details?.message || // Legacy nested message
    errorResponse?.code || // Legacy error code
    'Đăng ký thất bại!' // Fallback
  );
}

// SWR mutation fetcher function
async function registerPatientFetcher(
  url: string,
  { arg }: { arg: IPatientRegisterRequest }
): Promise<IPatientRegisterResponse> {
  return postJSON<IPatientRegisterResponse>(url, { body: JSON.stringify(arg) });
}

export default function usePatientRegister(): UsePatientRegisterReturn {
  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<IPatientRegisterResponse, IApiErrorResponse, string, IPatientRegisterRequest>(
    PATIENT_SERVICES.REGISTER,
    registerPatientFetcher
  );
  console.log(error);
  const registerPatient = async (data: IPatientRegisterRequest): Promise<IPatientRegisterResponse> => {
    try {
      const result = await originalTrigger(data);
      messageSuccess('Đăng ký thành công!', 'Tài khoản của bạn đã được tạo thành công');
      return result;
    } catch (err) {
      const errorResponse = err as IApiErrorResponse;
      console.log(errorResponse?.data);
      const errorMsg = getErrorMessage(errorResponse);
      messageError('Đăng ký thất bại!', errorMsg);
      console.log('Displayed error message:', errorMsg);
      throw err;
    }
  };

  return {
    registerPatient,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
}


