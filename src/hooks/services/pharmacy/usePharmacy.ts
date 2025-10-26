import { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { UsePutJSON } from '@/hooks/api';
import { PharmacyProfileUpdateResponse, UpdatePharmacyProfileParams } from '@/types/user';
import { API_ENDPOINTS } from '../constants';

export const useUpdatePharmacyProfile = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<PharmacyProfileUpdateResponse | null, Error, string, UpdatePharmacyProfileParams>(
    API_ENDPOINTS.PHARMACY_PROFILE,
    async (url: string, { arg }: { arg: UpdatePharmacyProfileParams }) => {
      return putJSON<PharmacyProfileUpdateResponse>(url, arg);
    }
  );

  const updateProfile = async (
    params: UpdatePharmacyProfileParams
  ): Promise<PharmacyProfileUpdateResponse | null | undefined> => {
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

