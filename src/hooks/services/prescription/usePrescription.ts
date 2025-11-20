import { useCallback, useEffect, useMemo } from 'react';

import useSWR from 'swr';
import { mutate } from 'swr';
import useSWRInfinite, { SWRInfiniteKeyLoader } from 'swr/infinite';
import useSWRMutation from 'swr/mutation';

import { UseGetAPI, UsePostJSON, UsePutJSON } from '@/hooks/api';
import {
  PrescriptionCountResponse,
  PrescriptionDetailResponse,
  PrescriptionResponse,
  PrescriptionsListResponse,
  UpdateDrugPricesParams,
  UpdateDrugPricesResponse,
  UpdatePrescriptionParams,
  UpdatePrescriptionResponse,
  UpdatePrescriptionStatusParams,
  UpdatePrescriptionStatusResponse
} from '@/types/prescription';

import { API_ENDPOINTS } from '../constants';

export interface UsePrescriptionsOptions {
  /**
   * Page size (limit)
   * @default 20
   */
  limit?: number;
  /**
   * Filter by status
   */
  status?: string;
  /**
   * Filter by appointment_id
   */
  appointment_id?: number | string;
  /**
   * Filter by prescription_id
   */
  prescription_id?: number | string;
  /**
   * Filter by patient_name
   */
  patient_name?: string;
  /**
   * Filter by province
   */
  province?: string;
  /**
   * Filter by from_date (YYYY-MM-DD format)
   */
  from_date?: string;
  /**
   * Filter by to_date (YYYY-MM-DD format)
   */
  to_date?: string;
  /**
   * SWR config overrides
   */
  swr?: {
    revalidateOnFocus?: boolean;
    revalidateIfStale?: boolean;
    revalidateOnReconnect?: boolean;
    revalidateFirstPage?: boolean;
  };
}

/**
 * Hook to fetch paginated list of prescriptions with infinite scroll support
 *
 * @example
 * const { items, isLoading, loadMore, isReachingEnd } = usePrescriptions({
 *   limit: 20,
 *   status: 'pending'
 * });
 */
export const usePrescriptions = ({
  limit = 20,
  status,
  appointment_id,
  prescription_id,
  patient_name,
  province,
  from_date,
  to_date,
  swr = { revalidateFirstPage: true }
}: UsePrescriptionsOptions = {}) => {
  const getApi = UseGetAPI();

  // Build a stable, memoized query string for filters (without page)
  const filterQS = useMemo(() => {
    const params: Record<string, unknown> = {
      limit
    };

    if (status !== undefined && status !== '') {
      params.status = status;
    }

    if (appointment_id !== undefined && appointment_id !== null && appointment_id !== '') {
      params.appointment_id = appointment_id;
    }

    if (prescription_id !== undefined && prescription_id !== null && prescription_id !== '') {
      params.prescription_id = prescription_id;
    }

    if (patient_name !== undefined && patient_name !== null && patient_name !== '') {
      params.patient_name = patient_name;
    }

    if (province !== undefined && province !== null && province !== '') {
      params.province = province;
    }

    if (from_date !== undefined && from_date !== null && from_date !== '') {
      params.from_date = from_date;
    }

    if (to_date !== undefined && to_date !== null && to_date !== '') {
      params.to_date = to_date;
    }

    const queryString = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryString.append(key, String(value));
      }
    });

    return queryString.toString();
  }, [limit, status, appointment_id, prescription_id, patient_name, province, from_date, to_date]);

  // SWR getKey: returns null when we should stop loading
  const getKey: SWRInfiniteKeyLoader = useCallback(
    (pageIndex, previousPageData: PrescriptionsListResponse | null) => {
      // If we've reached the end (server returned 0 results), stop
      if (previousPageData && previousPageData.data?.prescriptions?.length === 0) {
        return null;
      }
      const qs = new URLSearchParams(filterQS);
      qs.set('page', String(pageIndex + 1)); // 1-based pages on the API
      return `${API_ENDPOINTS.LIST_PRESCRIPTIONS}?${qs.toString()}`;
    },
    [filterQS]
  );

  const {
    data,
    error,
    isLoading,
    size,
    setSize,
    mutate: mutateSWR,
    isValidating
  } = useSWRInfinite<PrescriptionsListResponse>(getKey, (url: string) => getApi<PrescriptionsListResponse>(url), {
    revalidateOnFocus: swr?.revalidateOnFocus ?? false,
    revalidateIfStale: swr?.revalidateIfStale ?? false,
    revalidateOnReconnect: swr?.revalidateOnReconnect ?? false,
    revalidateFirstPage: swr?.revalidateFirstPage ?? false,
    // Disable caching - always fetch fresh data
    dedupingInterval: 0
  });

  // Flatten items from all pages
  const items: PrescriptionResponse[] = useMemo(
    () => (data ? data.flatMap((page) => page?.data?.prescriptions ?? []) : []),
    [data]
  );

  // Get pagination info from first page
  const pagination = useMemo(() => {
    const firstPage = data?.[0];
    return firstPage?.data?.pagination;
  }, [data]);

  // Derived paging flags
  const isEmpty = data?.[0]?.data?.prescriptions?.length === 0;
  const isLoadingInitial = isLoading && !data;
  const isLoadingMore = isLoadingInitial || (size > 0 && data && typeof data[size - 1] === 'undefined');
  const isReachingEnd = isEmpty || (data?.[data.length - 1]?.data?.prescriptions?.length ?? 0) < limit;

  // Reset pages to 1 when filters change (SWR will automatically refetch when key changes)
  useEffect(() => {
    // console.log('filterQS', filterQS);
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

  const refreshAll = () => mutateSWR(); // revalidate all pages

  // Optional: optimistic single-item updater by id
  const mutateItem = <K extends keyof PrescriptionResponse>(
    id: number,
    patch: Pick<PrescriptionResponse, K> | Partial<PrescriptionResponse>
  ) => {
    mutateSWR(
      (current) => {
        if (!current) return current;
        return current.map((page) => {
          if (!page?.data?.prescriptions) return page;
          return {
            ...page,
            data: {
              ...page.data,
              prescriptions: page.data.prescriptions.map((it) => (it.id === id ? { ...it, ...patch } : it))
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
    pagination,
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
 * Hook to fetch a single prescription by ID
 *
 * @example
 * const { prescription, isLoading, error } = usePrescription(123);
 */
export const usePrescription = (id: number | null | undefined) => {
  const getApi = UseGetAPI();

  const endpoint = id ? API_ENDPOINTS.PRESCRIPTION_BY_ID.replace(':id', id.toString()) : null;

  const { data, error, isLoading, mutate } = useSWR<PrescriptionDetailResponse>(
    endpoint,
    (url: string) => getApi<PrescriptionDetailResponse>(url),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true
    }
  );

  return {
    prescription: data?.data,
    isLoading,
    error: error || null,
    refetch: mutate
  };
};

/**
 * Hook to update prescription status and items
 *
 * @example
 * const { updatePrescription, isLoading } = useUpdatePrescription();
 * await updatePrescription(123, { status: 'assigned', items: [{ index: 0, price: 10000 }] });
 */
export const useUpdatePrescription = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<UpdatePrescriptionResponse, Error, string, { id: number; params: UpdatePrescriptionParams }>(
    API_ENDPOINTS.UPDATE_PHARMACY_PRESCRIPTION,
    async (url: string, { arg }: { arg: { id: number; params: UpdatePrescriptionParams } }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return putJSON<UpdatePrescriptionResponse>(endpoint, arg.params);
    }
  );

  const updatePrescription = async (
    id: number,
    params: UpdatePrescriptionParams
  ): Promise<UpdatePrescriptionResponse> => {
    const res = await originalTrigger({ id, params });

    // Refetch prescription detail after updating
    const prescriptionEndpoint = API_ENDPOINTS.PRESCRIPTION_BY_ID.replace(':id', id.toString());
    await mutate(prescriptionEndpoint);

    return res;
  };

  return {
    updatePrescription,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

/**
 * Hook to update prescription status using the status endpoint
 *
 * @example
 * const { updatePrescriptionStatus, isLoading } = useUpdatePrescriptionStatus();
 * await updatePrescriptionStatus(123, { action: 'cancel', reason: 'Out of stock' });
 */
export const useUpdatePrescriptionStatus = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<
    UpdatePrescriptionStatusResponse,
    Error,
    string,
    { id: number; params: UpdatePrescriptionStatusParams }
  >(
    API_ENDPOINTS.UPDATE_PRESCRIPTION_STATUS,
    async (url: string, { arg }: { arg: { id: number; params: UpdatePrescriptionStatusParams } }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return postJSON<UpdatePrescriptionStatusResponse>(endpoint, arg.params);
    }
  );

  const updatePrescriptionStatus = async (
    id: number,
    params: UpdatePrescriptionStatusParams
  ): Promise<UpdatePrescriptionStatusResponse> => {
    const res = await originalTrigger({ id, params });

    // Refetch prescription detail after updating
    const prescriptionEndpoint = API_ENDPOINTS.PRESCRIPTION_BY_ID.replace(':id', id.toString());
    await mutate(prescriptionEndpoint);

    return res;
  };

  return {
    updatePrescriptionStatus,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

/**
 * Hook to update drug prices only
 *
 * @example
 * const { updateDrugPrices, isLoading } = useUpdateDrugPrices();
 * await updateDrugPrices(123, { items: [{ drug_id: 'abc123', price: 15000 }] });
 */
export const useUpdateDrugPrices = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<UpdateDrugPricesResponse, Error, string, { id: number; params: UpdateDrugPricesParams }>(
    API_ENDPOINTS.UPDATE_PHARMACY_PRESCRIPTION,
    async (url: string, { arg }: { arg: { id: number; params: UpdateDrugPricesParams } }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return putJSON<UpdateDrugPricesResponse>(endpoint, arg.params);
    }
  );

  const updateDrugPrices = async (id: number, params: UpdateDrugPricesParams): Promise<UpdateDrugPricesResponse> => {
    const res = await originalTrigger({ id, params });

    // Refetch prescription detail after updating
    const prescriptionEndpoint = API_ENDPOINTS.PRESCRIPTION_BY_ID.replace(':id', id.toString());
    await mutate(prescriptionEndpoint);

    return res;
  };

  return {
    updateDrugPrices,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

/**
 * Hook to fetch prescription counts by status
 *
 * @example
 * const { total, preparing, completed, isLoading, refetch } = usePrescriptionCount();
 * const { total, preparing, completed, isLoading, refetch } = usePrescriptionCount({ from_date: '01-01-2024', to_date: '31-01-2024' });
 */
export const usePrescriptionCount = ({ from_date, to_date }: { from_date?: string; to_date?: string } = {}) => {
  const getApi = UseGetAPI();

  // Build query string with date parameters
  const queryString = useMemo(() => {
    const params: Record<string, unknown> = {};

    if (from_date !== undefined && from_date !== null && from_date !== '') {
      params.from_date = from_date;
    }

    if (to_date !== undefined && to_date !== null && to_date !== '') {
      params.to_date = to_date;
    }

    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.append(key, String(value));
      }
    });

    return query.toString();
  }, [from_date, to_date]);

  // Build the API endpoint with query string
  const endpoint = useMemo(() => {
    const baseUrl = API_ENDPOINTS.PRESCRIPTION_COUNT;
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  }, [queryString]);

  const { data, error, isLoading, mutate } = useSWR<PrescriptionCountResponse>(
    endpoint,
    getApi,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true
    }
  );

  // Extract counts from API response with fallback to 0
  const counts = useMemo(() => {
    const apiCounts = data?.data;
    if (!apiCounts) {
      return {
        total: 0,
        preparing: 0,
        completed: 0,
        cancelled: 0
      };
    }

    return {
      total: apiCounts.total ?? 0,
      preparing: apiCounts.preparing ?? 0,
      completed: apiCounts.completed ?? 0,
      cancelled: apiCounts.cancelled ?? 0
    };
  }, [data]);

  return {
    total: counts.total,
    preparing: counts.preparing,
    completed: counts.completed,
    cancelled: counts.cancelled,
    isLoading,
    error: error || null,
    refetch: mutate
  };
};
