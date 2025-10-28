import useSWR, { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { UseGetAPI, UsePostAPI, UsePutJSON } from '@/hooks/api';
import { BookAppointmentResponse } from '@/types/book-appointment';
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

export const useGetListDoctors = () => {
  const {
    data,
    error,
    isLoading,
    mutate: mutateListDoctors
  } = useSWR<ListDoctorsResponse>(API_ENDPOINTS.LIST_DOCTORS, UseGetAPI(), {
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

export const useGetDoctorAvailableSlots = ({
  doctorId,
  date,
  type
}: {
  doctorId: number | null;
  date: string;
  type: ScheduleType;
}) => {
  const params = buildQuery({
    date,
    type
  });
  const endpoint = doctorId ? API_ENDPOINTS.DOCTOR_AVAILABLE_SLOTS.replace(':id', doctorId.toString()) : null;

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
  const postJSON = UsePostAPI();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<
    BookAppointmentResponse,
    Error,
    string,
    { doctorId: number; date: string; timeSlot: string; type: ScheduleType }
  >(API_ENDPOINTS.BOOK_APPOINTMENT, async (url: string, { arg }) => {
    return postJSON<BookAppointmentResponse>(url, arg);
  });

  const bookAppointment = async (params: {
    doctorId: number;
    date: string;
    timeSlot: string;
    type: ScheduleType;
  }): Promise<BookAppointmentResponse> => {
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
