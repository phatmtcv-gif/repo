import { mutate } from 'swr';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';

import { UseGetAPI, UsePutJSON } from '@/hooks/api';
import {
  PatientMedicalRecordResponse,
  PatientProfileUpdateResponse,
  UpdatePatientMedicalRecordParams,
  UpdatePatientProfileParams
} from '@/types/user';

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

export const useGetPatientMedicalRecord = () => {
  const getAPI = UseGetAPI();

  const { data, error, isLoading, mutate } = useSWR<PatientMedicalRecordResponse>(
    API_ENDPOINTS.PATIENT_MEDICAL_RECORD,
    getAPI,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false
    }
  );

  return {
    medicalRecord: data?.data,
    isLoading,
    error: error || null,
    refetch: mutate
  };
};

export const useUpdatePatientMedicalRecord = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<PatientMedicalRecordResponse | null, Error, string, UpdatePatientMedicalRecordParams>(
    API_ENDPOINTS.PATIENT_MEDICAL_RECORD,
    async (url: string, { arg }: { arg: UpdatePatientMedicalRecordParams }) => {
      return putJSON<PatientMedicalRecordResponse>(url, arg);
    }
  );

  const updateMedicalRecord = async (
    params: UpdatePatientMedicalRecordParams
  ): Promise<PatientMedicalRecordResponse | null | undefined> => {
    const res = await originalTrigger(params);
    await mutate(API_ENDPOINTS.PATIENT_MEDICAL_RECORD);
    return res;
  };

  return {
    updateMedicalRecord,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
