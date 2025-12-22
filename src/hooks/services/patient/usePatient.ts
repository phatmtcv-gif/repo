import { mutate } from 'swr';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';

import { UsePostJSON, UsePutJSON } from '@/hooks/api';
import { PatientOnboardingPayload } from '@/pages/Home/component/RegisterModal/PatientOnboardingModal/types';
import {
  PatientOnboardingResponse,
  VietnamesePatientData,
  VietnamesePatientDataResponse
} from '@/types/external-patient';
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

export const useSubmitPatientOnboarding = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<PatientOnboardingResponse | null, Error, string, PatientOnboardingPayload>(
    API_ENDPOINTS.PATIENT_ONBOARDING,
    async (url: string, { arg }: { arg: PatientOnboardingPayload }) => {
      return postJSON<PatientOnboardingResponse>(url, arg);
    }
  );

  const submitOnboarding = async (
    params: PatientOnboardingPayload
  ): Promise<PatientOnboardingResponse | null | undefined> => {
    const res = await originalTrigger(params);
    await mutate(API_ENDPOINTS.PROFILE);
    return res;
  };

  return {
    submitOnboarding,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useUpdatePatientMedicalRecord = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<VietnamesePatientDataResponse | null, Error, string, VietnamesePatientData>(
    API_ENDPOINTS.PATIENT_MEDICAL_RECORD,
    async (url: string, { arg }: { arg: VietnamesePatientData }) => {
      return putJSON<VietnamesePatientDataResponse>(url, arg);
    }
  );

  const updateMedicalRecord = async (
    data: VietnamesePatientData
  ): Promise<VietnamesePatientDataResponse | null | undefined> => {
    const res = await originalTrigger(data);
    await mutate(API_ENDPOINTS.PROFILE);
    return res;
  };

  return {
    updateMedicalRecord,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
