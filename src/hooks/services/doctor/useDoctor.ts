import useSWR, { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { UseGetAPI, UsePostJSON, UsePutJSON } from '@/hooks/api';
import {
  BookAppointmentParams,
  BookAppointmentResponse,
  BookAppointmentScheduleResponse,
  PrescriptionParams,
  ScheduleSetting
} from '@/types/book-appointment';
import { PrescriptionDetailResponse } from '@/types/prescription';
import {
  DoctorAvailableSlotsResponse,
  DoctorProfileUpdateResponse,
  ListDoctorsResponse,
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

export const useGetListDoctors = ({
  page,
  limit,
  specialty_id,
  patient_address,
  radius,
  patient_lat,
  patient_lng
}: {
  page: number;
  limit: number;
  specialty_id?: number;
  patient_address?: string;
  radius?: number;
  patient_lat?: number;
  patient_lng?: number;
}) => {
  const params = buildQuery({ page, limit, specialty_id, patient_address, radius, patient_lat, patient_lng });
  const {
    data,
    error,
    isLoading,
    mutate: mutateListDoctors
  } = useSWR<ListDoctorsResponse>(`${API_ENDPOINTS.LIST_DOCTORS}${params}`, UseGetAPI(), {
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

export const useGetDoctorAvailableSlots = ({ doctorId, date }: { doctorId: number | null; date: string | null }) => {
  const params = buildQuery({
    booking_day: date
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

export const useGetDoctorSchedule = ({ doctorId }: { doctorId: number | null }) => {
  const endpoint = doctorId ? API_ENDPOINTS.DOCTORS_SCHEDULE.replace(':id', doctorId.toString()) : null;
  const {
    data,
    error,
    isLoading,
    mutate: mutateDoctorSchedule
  } = useSWR<BookAppointmentScheduleResponse>(endpoint, UseGetAPI(), {
    revalidateOnFocus: false
  });

  const refetchDoctorSchedule = async () => {
    await mutateDoctorSchedule();
  };

  return {
    data,
    error,
    isLoading,
    refetchDoctorSchedule
  };
};

export const useUpdateDoctorSchedule = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<BookAppointmentScheduleResponse, Error, string, ScheduleSetting>(
    API_ENDPOINTS.UPDATE_DOCTOR_SCHEDULE,
    async (url: string, { arg }) => {
      return putJSON<BookAppointmentScheduleResponse>(url, arg);
    }
  );

  const updateSchedule = async (params: ScheduleSetting): Promise<BookAppointmentScheduleResponse> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    updateSchedule,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useDoctorCreatePrescription = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<PrescriptionDetailResponse, Error, string, PrescriptionParams>(
    API_ENDPOINTS.CREATE_PRESCRIPTION,
    async (url: string, { arg }) => {
      return postJSON<PrescriptionDetailResponse>(url, arg);
    }
  );

  const createPrescription = async (params: PrescriptionParams): Promise<PrescriptionDetailResponse> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    createPrescription,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useUpdateDoctorPrescription = ({ prescriptionId }: { prescriptionId: number }) => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<PrescriptionDetailResponse, Error, string, PrescriptionParams>(
    prescriptionId ? API_ENDPOINTS.PRESCRIPTION_BY_ID.replace(':id', prescriptionId.toString()) : '',
    async (url: string, { arg }) => {
      return putJSON<PrescriptionDetailResponse>(url, arg);
    }
  );

  const updatePrescription = async (params: PrescriptionParams): Promise<PrescriptionDetailResponse> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    updatePrescription,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
