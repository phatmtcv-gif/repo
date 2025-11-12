import useSWR, { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { UseGetAPI, UsePutJSON } from '@/hooks/api';
import { PrescriptionDetailResponse } from '@/types/prescription';
import {
  ListPharmaciesParams,
  ListPharmaciesResponse,
  PharmacyProfileUpdateResponse,
  UpdatePharmacyProfileParams
} from '@/types/user';
import { buildQuery } from '@/utils';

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

export const useListPharmacies = ({
  page,
  limit,
  patient_lat,
  patient_lng,
  patient_address,
  radius
}: ListPharmaciesParams) => {
  const params = buildQuery({ page, limit, patient_lat, patient_lng, patient_address, radius });
  const {
    data,
    error,
    isLoading,
    mutate: mutateListPharmacies
  } = useSWR<ListPharmaciesResponse>(`${API_ENDPOINTS.PHARMACIES}${params}`, UseGetAPI(), {
    revalidateOnFocus: false
  });

  const refetchListPharmacies = async () => {
    await mutateListPharmacies();
  };

  return {
    data,
    error,
    isLoading,
    refetchListPharmacies
  };
};

export const useAssignPrescriptionToPharmacy = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<PrescriptionDetailResponse | null, Error, string, { id: number; pharmacy_id: number }>(
    API_ENDPOINTS.ASSIGN_PRESCRIPTION_TO_PHARMACY,
    async (url: string, { arg }: { arg: { id: number; pharmacy_id: number } }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return putJSON<PrescriptionDetailResponse>(endpoint, arg);
    }
  );

  const assignPrescriptionToPharmacy = async (
    id: number,
    pharmacy_id: number
  ): Promise<PrescriptionDetailResponse | null | undefined> => {
    const res = await originalTrigger({ id, pharmacy_id });

    return res;
  };

  return {
    assignPrescriptionToPharmacy,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
