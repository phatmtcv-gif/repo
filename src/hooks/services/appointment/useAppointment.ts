import { useCallback, useEffect, useMemo } from 'react';

import useSWR from 'swr';
import { mutate } from 'swr';
import useSWRInfinite, { SWRInfiniteKeyLoader } from 'swr/infinite';
import useSWRMutation from 'swr/mutation';

import { UseGetAPI, UsePutJSON } from '@/hooks/api';
import {
  AppointmentCountResponse,
  AppointmentModeType,
  AppointmentResponse,
  AppointmentStatusType,
  AppointmentsListResponse,
  UpdateAppointmentParams,
  UpdateAppointmentRequest,
  UpdateAppointmentResponse
} from '@/types/book-appointment';

import { API_ENDPOINTS } from '../constants';

export interface UseAppointmentsOptions {
  /**
   * Page size (limit)
   * @default 10
   */
  limit?: number;
  /**
   * Filter by booking day (dd-MM-yyyy format)
   */
  booking_day?: string;
  /**
   * Filter by appointment status. Can be a single status, array of statuses, or comma-separated string.
   * Example: 'approved' or ['approved', 'rejected'] or 'approved,rejected,new'
   */
  status?: AppointmentStatusType | AppointmentStatusType[];
  /**
   * Filter by visit mode. Can be a single mode, array of modes, or comma-separated string.
   * Example: 'online' or ['online', 'offline'] or 'online,offline'
   */
  mode?: AppointmentModeType | AppointmentModeType[];
  /**
   * Filter by doctor ID
   */
  doctor_id?: number;
  /**
   * Filter by patient ID
   */
  patient_id?: number;
  /**
   * Filter by prescription status (whether the appointment already has a prescription)
   */
  is_prescribed?: boolean;
  /**
   * SWR config overrides
   */
  swr?: {
    revalidateOnFocus?: boolean;
    revalidateIfStale?: boolean;
    revalidateOnReconnect?: boolean;
  };
}

const buildFilterQueryString = (params: Record<string, unknown>) => {
  const queryString = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        queryString.append(key, value.join(','));
      } else {
        queryString.append(key, String(value));
      }
    }
  });

  return queryString.toString();
};

/**
 * Hook to fetch paginated list of appointments with infinite scroll support
 *
 * @example
 * // Using enum values
 * import { AppointmentStatus, AppointmentMode } from '@/types/book-appointment';
 *
 * const { items, isLoading, loadMore, isReachingEnd } = useAppointments({
 *   limit: 10,
 *   status: AppointmentStatus.APPROVED,
 *   mode: AppointmentMode.ONLINE
 * });
 *
 * @example
 * // Using multiple values (array or comma-separated string)
 * const { items, isLoading, refreshAll } = useAppointments({
 *   limit: 10,
 *   status: [AppointmentStatus.APPROVED, AppointmentStatus.REJECTED],
 *   mode: 'online,offline',
 *   booking_day: '22-08-2025'
 * });
 */
export const useAppointments = ({
  limit = 10,
  booking_day,
  status,
  mode,
  doctor_id,
  patient_id,
  is_prescribed,
  swr
}: UseAppointmentsOptions = {}) => {
  const getApi = UseGetAPI();

  // Build a stable, memoized query string for filters (without page)
  const filterQS = useMemo(() => {
    const params: Record<string, unknown> = {
      limit,
      booking_day,
      status,
      mode,
      doctor_id,
      patient_id,
      is_prescribed
    };

    return buildFilterQueryString(params);
  }, [limit, booking_day, status, mode, doctor_id, patient_id, is_prescribed]);

  // SWR getKey: returns null when we should stop loading
  const getKey: SWRInfiniteKeyLoader = useCallback(
    (pageIndex, previousPageData: AppointmentsListResponse | null) => {
      // If we've reached the end (server returned 0 results), stop
      if (previousPageData && previousPageData.data?.result?.length === 0) {
        return null;
      }
      const qs = new URLSearchParams(filterQS);
      qs.set('page', String(pageIndex + 1)); // 1-based pages on the API
      return `${API_ENDPOINTS.LIST_APPOINTMENTS}?${qs.toString()}`;
    },
    [filterQS]
  );

  const { data, error, isLoading, size, setSize, mutate, isValidating } = useSWRInfinite<AppointmentsListResponse>(
    getKey,
    (url: string) => getApi<AppointmentsListResponse>(url),
    {
      revalidateOnFocus: swr?.revalidateOnFocus ?? false,
      revalidateIfStale: swr?.revalidateIfStale ?? false,
      revalidateOnReconnect: swr?.revalidateOnReconnect ?? true,
      revalidateFirstPage: false,
      // Deduplicate requests to prevent refetching same pages
      dedupingInterval: 2000
    }
  );

  // Flatten items from all pages
  const items: AppointmentResponse[] = useMemo(
    () => (data ? data.flatMap((page) => page?.data?.result ?? []) : []),
    [data]
  );

  // Derived paging flags
  const isEmpty = data?.[0]?.data?.result?.length === 0;
  const isLoadingInitial = isLoading && !data;
  const isLoadingMore = isLoadingInitial || (size > 0 && data && typeof data[size - 1] === 'undefined');
  const isReachingEnd = isEmpty || (data?.[data.length - 1]?.data?.result?.length ?? 0) < limit;

  // Reset pages to 1 when filters change
  useEffect(() => {
    setSize(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterQS]);

  // Helpers
  const loadMore = useCallback(() => {
    if (!isReachingEnd && !isValidating) {
      // Only fetch the next page, don't refetch existing pages
      setSize((prevSize) => prevSize + 1);
    }
  }, [isReachingEnd, isValidating, setSize]);

  const refreshAll = () => mutate(); // revalidate all pages

  // Optional: optimistic single-item updater by id
  const mutateItem = <K extends keyof AppointmentResponse>(
    id: number,
    patch: Pick<AppointmentResponse, K> | Partial<AppointmentResponse>
  ) => {
    mutate(
      (current) => {
        if (!current) return current;
        return current.map((page) => {
          if (!page?.data?.result) return page;
          return {
            ...page,
            data: {
              ...page.data,
              result: page.data.result.map((it) => (it.id === id ? { ...it, ...patch } : it))
            }
          };
        });
      },
      { revalidate: false }
    );
  };

  return {
    items,
    pages: data,
    error,
    isLoading: isLoadingInitial,
    isValidating,
    isLoadingMore,
    isReachingEnd,
    pageCount: size,
    setPageCount: setSize,
    loadMore,
    refreshAll,
    mutateItem
  };
};

/**
 * Hook to fetch patient appointments via /api/v1/patient/appointments endpoint
 */
export const usePatientAppointments = ({ limit = 10, booking_day, status, mode, swr }: UseAppointmentsOptions = {}) => {
  const getApi = UseGetAPI();

  const filterQS = useMemo(() => {
    const params: Record<string, unknown> = {
      limit,
      booking_day,
      status,
      mode
    };

    return buildFilterQueryString(params);
  }, [limit, booking_day, status, mode]);

  const getKey: SWRInfiniteKeyLoader = useCallback(
    (pageIndex, previousPageData: AppointmentsListResponse | null) => {
      if (previousPageData && previousPageData.data?.result?.length === 0) {
        return null;
      }
      const qs = new URLSearchParams(filterQS);
      qs.set('page', String(pageIndex + 1));
      return `${API_ENDPOINTS.LIST_PATIENT_APPOINTMENTS}?${qs.toString()}`;
    },
    [filterQS]
  );

  const { data, error, isLoading, size, setSize, mutate, isValidating } = useSWRInfinite<AppointmentsListResponse>(
    getKey,
    (url: string) => getApi<AppointmentsListResponse>(url),
    {
      revalidateOnFocus: swr?.revalidateOnFocus ?? false,
      revalidateIfStale: swr?.revalidateIfStale ?? false,
      revalidateOnReconnect: swr?.revalidateOnReconnect ?? true,
      revalidateFirstPage: false,
      dedupingInterval: 2000
    }
  );

  const items: AppointmentResponse[] = useMemo(
    () => (data ? data.flatMap((page) => page?.data?.result ?? []) : []),
    [data]
  );

  const isEmpty = data?.[0]?.data?.result?.length === 0;
  const isLoadingInitial = isLoading && !data;
  const isLoadingMore = isLoadingInitial || (size > 0 && data && typeof data[size - 1] === 'undefined');
  const isReachingEnd = isEmpty || (data?.[data.length - 1]?.data?.result?.length ?? 0) < limit;

  useEffect(() => {
    setSize(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterQS]);

  const loadMore = useCallback(() => {
    if (!isReachingEnd && !isValidating) {
      setSize((prevSize) => prevSize + 1);
    }
  }, [isReachingEnd, isValidating, setSize]);

  const refreshAll = () => mutate();

  return {
    items,
    pages: data,
    error,
    isLoading: isLoadingInitial,
    isValidating,
    isLoadingMore,
    isReachingEnd,
    pageCount: size,
    setPageCount: setSize,
    loadMore,
    refreshAll
  };
};

/**
 * Hook to update appointment status (accept/reject)
 *
 * @example
 * const { updateAppointment, isLoading, error } = useUpdateAppointment();
 *
 * // Accept appointment
 * await updateAppointment({
 *   id: appointmentId,
 *   params: { status: 'approved' }
 * });
 *
 * // Reject appointment with reason
 * await updateAppointment({
 *   id: appointmentId,
 *   params: {
 *     status: 'rejected',
 *     reason_reject: 'conflicting_schedule'
 *   }
 * });
 */
export const useUpdateAppointment = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<UpdateAppointmentResponse, Error, string, UpdateAppointmentRequest>(
    API_ENDPOINTS.UPDATE_APPOINTMENT,
    async (url: string, { arg }: { arg: UpdateAppointmentRequest }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      const params: UpdateAppointmentParams = arg.params;
      return putJSON<UpdateAppointmentResponse>(endpoint, params);
    }
  );

  const updateAppointment = async (
    request: UpdateAppointmentRequest
  ): Promise<UpdateAppointmentResponse | null | undefined> => {
    const res = await originalTrigger(request);

    // Invalidate all appointment list caches to refresh the data
    // This will trigger revalidation of all useAppointments hooks
    mutate((key) => {
      if (typeof key === 'string') {
        return key.includes(API_ENDPOINTS.LIST_APPOINTMENTS);
      }
      return false;
    });

    // Also invalidate the appointment counts cache
    mutate(API_ENDPOINTS.APPOINTMENT_COUNT);

    return res;
  };

  return {
    updateAppointment,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

/**
 * Hook to fetch appointment counts by status and mode
 *
 * @example
 * const { counts, isLoading, refetch } = useAppointmentCounts();
 *
 * // counts will be: { approved: 0, online: 0, offline: 0, rejected: 0 }
 * // Note: API returns 'onsite' but we map it to 'offline' for consistency with UI
 */
export const useAppointmentCounts = () => {
  const getApi = UseGetAPI();

  const { data, error, isLoading, mutate } = useSWR<AppointmentCountResponse>(API_ENDPOINTS.APPOINTMENT_COUNT, getApi, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true
  });

  // Map API response to component format (onsite -> offline)
  const counts = useMemo(() => {
    const apiCounts = data?.data;
    if (!apiCounts) {
      return {
        approved: 0,
        online: 0,
        offline: 0,
        rejected: 0,
        completed: 0,
        pending: 0
      };
    }

    return {
      approved: apiCounts.approved ?? 0,
      online: apiCounts.online ?? 0,
      offline: apiCounts.onsite ?? 0, // Map onsite to offline
      rejected: apiCounts.rejected ?? 0,
      completed: apiCounts.completed ?? 0,
      pending: apiCounts.new ?? 0 // Pending appointments have status 'new'
    };
  }, [data]);

  return {
    counts,
    isLoading,
    error: error || null,
    refetch: mutate
  };
};

/**
 * Hook to cancel a patient appointment
 *
 * @example
 * const { cancelAppointment, isLoading, error } = useCancelPatientAppointment();
 *
 * // Cancel appointment with reason
 * await cancelAppointment({
 *   appointmentId: 123,
 *   reason_reject: 'Cannot attend due to emergency'
 * });
 */
export const useCancelPatientAppointment = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<UpdateAppointmentResponse, Error, string, { appointmentId: number; reason_reject: string }>(
    API_ENDPOINTS.PATIENT_UPDATE_APPOINTMENT,
    async (url: string, { arg }: { arg: { appointmentId: number; reason_reject: string } }) => {
      const endpoint = url.replace(':id', arg.appointmentId.toString());
      const body = {
        status: 'rejected',
        reason_reject: arg.reason_reject
      };
      return putJSON<UpdateAppointmentResponse>(endpoint, body);
    }
  );

  const cancelAppointment = async ({
    appointmentId,
    reason_reject
  }: {
    appointmentId: number;
    reason_reject: string;
  }): Promise<UpdateAppointmentResponse | null | undefined> => {
    const res = await originalTrigger({ appointmentId, reason_reject });

    // Invalidate all appointment list caches to refresh the data
    // This will trigger revalidation of all useAppointments hooks
    mutate((key) => {
      if (typeof key === 'string') {
        return key.includes(API_ENDPOINTS.LIST_APPOINTMENTS);
      }
      return false;
    });

    // Also invalidate the appointment counts cache
    mutate(API_ENDPOINTS.APPOINTMENT_COUNT);

    return res;
  };

  return {
    cancelAppointment,
    isLoading: isMutating,
    error: error || null
  };
};
