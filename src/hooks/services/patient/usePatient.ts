import { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { UsePutJSON } from '@/hooks/api';
import { PatientProfileUpdateResponse, UpdatePatientProfileParams } from '@/types/user';

import { API_ENDPOINTS } from '../constants';

export const useUpdatePatientProfile = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<PatientProfileUpdateResponse | null, Error, string, UpdatePatientProfileParams>(
    API_ENDPOINTS.PATIENT_PROFILE,
    async (url: string, { arg }: { arg: UpdatePatientProfileParams }) => {
      return putJSON<PatientProfileUpdateResponse>(url, arg);
    }
  );

  const updateProfile = async (
    params: UpdatePatientProfileParams
  ): Promise<PatientProfileUpdateResponse | null | undefined> => {
    const res = await originalTrigger(params);
    await mutate(API_ENDPOINTS.PROFILE);
    return res;
  };

  return {
    updateProfile,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
