import { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { UsePutJSON } from '@/hooks/api';
import { DoctorProfileUpdateResponse, UpdateDoctorProfileParams } from '@/types/user';

import { API_ENDPOINTS } from '../constants';

export const useUpdateDoctorProfile = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<DoctorProfileUpdateResponse | null, Error, string, UpdateDoctorProfileParams>(
    API_ENDPOINTS.DOCTOR_PROFILE,
    async (url: string, { arg }: { arg: UpdateDoctorProfileParams }) => {
      return putJSON<DoctorProfileUpdateResponse>(url, arg);
    }
  );

  const updateProfile = async (
    params: UpdateDoctorProfileParams
  ): Promise<DoctorProfileUpdateResponse | null | undefined> => {
    const res = await originalTrigger(params);

    // Refetch profile after updating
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
