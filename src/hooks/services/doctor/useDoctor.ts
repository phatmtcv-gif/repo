import useSWR, { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { UseGetAPI, UsePostJSON, UsePutJSON } from '@/hooks/api';
import { BookAppointmentParams, BookAppointmentResponse } from '@/types/book-appointment';
import {
  DoctorAvailableSlotsResponse,
  DoctorProfileUpdateResponse,
  ListDoctorsResponse,
  ScheduleType,
  UpdateDoctorProfileParams
} from '@/types/user';
import { buildQuery } from '@/utils';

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

export const useGetListDoctors = ({ page, limit }: { page: number; limit: number }) => {
  const params = buildQuery({ page, limit });
  const {
    data,
    error,
    isLoading,
    mutate: mutateListDoctors
  } = useSWR<ListDoctorsResponse>(`${API_ENDPOINTS.LIST_DOCTORS}${params}`, UseGetAPI(), {
    onSuccess: (data) => {
      console.log('data', data);
    },
    revalidateOnFocus: false
  });

  const refetchListDoctors = async () => {
    await mutateListDoctors();
  };

  return {
    data,
    error,
    isLoading,
    refetchListDoctors
  };
};

export const useGetDoctorById = (doctorId: number | null) => {
  const {
    data,
    error,
    isLoading,
    mutate: mutateDoctorProfile
  } = useSWR<DoctorProfileUpdateResponse>(
    doctorId ? API_ENDPOINTS.DOCTOR_BY_ID.replace(':id', doctorId.toString()) : null,
    UseGetAPI(),
    {
      revalidateOnFocus: false
    }
  );

  const refetchDoctorProfile = async () => {
    await mutateDoctorProfile();
  };

  return {
    data,
    error,
    isLoading,
    refetchDoctorProfile
  };
};

export const useGetDoctorAvailableSlots = ({
  doctorId,
  date,
  type
}: {
  doctorId: number | null;
  date: string | null;
  type: ScheduleType;
}) => {
  const params = buildQuery({
    date,
    type
  });
  const endpoint = doctorId && date ? API_ENDPOINTS.DOCTOR_AVAILABLE_SLOTS.replace(':id', doctorId.toString()) : null;

  const {
    data,
    error,
    isLoading,
    mutate: mutateAvailableSlots
  } = useSWR<DoctorAvailableSlotsResponse>(endpoint ? `${endpoint}${params}` : null, UseGetAPI(), {
    revalidateOnFocus: false
  });

  const refetchAvailableSlots = async () => {
    await mutateAvailableSlots();
  };

  return {
    data,
    error,
    isLoading,
    refetchAvailableSlots
  };
};

export const useBookAppointment = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<BookAppointmentResponse, Error, string, BookAppointmentParams>(
    API_ENDPOINTS.BOOK_APPOINTMENT,
    async (url: string, { arg }) => {
      return postJSON<BookAppointmentResponse>(url, arg);
    }
  );

  const bookAppointment = async (params: BookAppointmentParams): Promise<BookAppointmentResponse> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    bookAppointment,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
