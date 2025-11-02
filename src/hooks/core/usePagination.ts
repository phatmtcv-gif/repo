import queryString from 'query-string';

import { useCallback, useMemo, useState } from 'react';

import useSWRInfinite from 'swr/infinite';

import { ResponseBacSiOi } from '@/types/utils';

/**
 * Structure for each page of paginated data
 */
export interface PaginatedPage<T> {
  data: T[];
  total: number;
}

/**
 * API response structure with pagination
 */
export interface PaginatedData<T> {
  pagination: {
    page: number;
    size: number;
    total: number;
  };
  result: T[];
}

export interface UsePaginationOptions<T, R = ResponseBacSiOi<PaginatedData<T>>> {
  endpoint: string;
  limit?: number;
  enabled?: boolean;
  /**
   * Additional query parameters to include in the URL (filters, etc.)
   */
  queryParams?: Record<string, unknown>;
  /**
   * Fetcher function that receives the complete URL and returns the raw API response
   * API format: { data: { pagination: {...}, result: [...] }, message, ... }
   */
  fetcher: (url: string) => Promise<R>;
}

export interface UsePaginationResult<T> {
  data: T[];
  isLoading: boolean;
  isLoadingMore: boolean;
  error: Error | undefined;
  currentPage: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  loadMore: () => void;
  goToPage: (page: number) => void;
  setLimit: (limit: number) => void;
  refetch: () => void;
  reset: () => void;
}

/**
 * Generic pagination hook using SWR Infinite
 *
 * @template T - The type of items in the paginated data
 * @param options - Configuration options
 * @returns Pagination state and controls
 *
 * @example
 * // Using the hook with a fetcher that returns raw API response
 * // usePagination will automatically transform it
 * import { UseGetAPI } from '@/hooks/api';
 *
 * const getApi = UseGetAPI();
 * const { data, isLoading, loadMore, hasNextPage } = usePagination<Appointment, AppointmentsListResponse>({
 *   endpoint: '/api/v1/appointments',
 *   limit: 10,
 *   fetcher: getApi  // Returns { data: { pagination: {...}, result: [...] }, ... }
 * });
 */
export function usePagination<T, R = ResponseBacSiOi<PaginatedData<T>>>({
  endpoint,
  limit: initialLimit = 10,
  enabled = true,
  queryParams = {},
  fetcher
}: UsePaginationOptions<T, R>): UsePaginationResult<T> {
  const [limit, setLimitState] = useState(initialLimit);

  const getApiKey = useCallback(
    (pageIndex: number, previousPageData: R | null) => {
      // If enabled is false, don't fetch
      if (!enabled) {
        return null;
      }

      // Build complete URL with page, limit, and all query params
      const baseEndpoint = endpoint.split('#')[0]; // Remove hash fragment if present
      const page = pageIndex + 1; // Convert 0-indexed to 1-indexed

      // Merge all params: queryParams (filters) + page + limit
      const allParams = {
        ...queryParams,
        page,
        limit
      };

      // Build query string using query-string library for proper encoding
      const queryStr = queryString.stringify(allParams, {
        arrayFormat: 'comma',
        skipNull: true,
        skipEmptyString: true
      });

      const key = queryStr ? `${baseEndpoint}?${queryStr}` : baseEndpoint;

      // First page always fetches
      if (pageIndex === 0) {
        return key;
      }

      // For subsequent pages, check if we've reached the end
      if (!previousPageData) {
        return null;
      }

      // Extract total from previous page to check if we've loaded all items
      let total = 0;
      if (typeof previousPageData === 'object' && previousPageData !== null) {
        // Check if it's already in PaginatedPage format
        if ('total' in previousPageData && typeof (previousPageData as { total: unknown }).total === 'number') {
          total = (previousPageData as unknown as PaginatedPage<T>).total;
        } else {
          // Extract from ResponseBacSiOi format
          const apiResponse = previousPageData as ResponseBacSiOi<PaginatedData<T>> | null | undefined;
          total = apiResponse?.data?.pagination?.total ?? 0;
        }
      }

      // Check if we've loaded all available items
      const totalLoaded = pageIndex * limit;
      if (total > 0 && totalLoaded >= total) {
        return null;
      }

      return key;
    },
    [endpoint, limit, enabled, queryParams]
  );

  // Wrap fetcher to ensure it's called
  // SWR Infinite will call this with the key returned by getApiKey
  const stableFetcher = useCallback(
    async (key: string | null): Promise<R> => {
      if (!key) {
        throw new Error('Cannot fetch with null key');
      }
      return fetcher(key);
    },
    [fetcher]
  );

  const swrResult = useSWRInfinite<R>(getApiKey, stableFetcher as (key: string) => Promise<R>, {
    revalidateOnFocus: false,
    revalidateOnMount: true,
    revalidateFirstPage: true
  });

  const { data, error, isLoading, isValidating, size, setSize, mutate } = swrResult;

  // Transform and flatten all pages into a single array
  // Transform from API format { data: { pagination: {...}, result: [...] }, ... } to { data: T[], total: number }
  const flattenedData = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [];
    }

    return data.flatMap((rawPage) => {
      if (!rawPage || typeof rawPage !== 'object') {
        return [];
      }

      // Check if it's already in PaginatedPage format (e.g., mock data)
      if ('data' in rawPage && 'total' in rawPage && Array.isArray((rawPage as { data: unknown[] }).data)) {
        return (rawPage as PaginatedPage<T>).data;
      }

      // Transform from ResponseBacSiOi format
      const apiResponse = rawPage as ResponseBacSiOi<PaginatedData<T>> | null | undefined;
      const resultData = apiResponse?.data?.result;
      return Array.isArray(resultData) ? resultData : [];
    });
  }, [data]);

  // Calculate derived states from the first page (which has total count)
  const totalItems = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) {
      return 0;
    }
    const firstPage = data[0];
    if (!firstPage || typeof firstPage !== 'object') {
      return 0;
    }

    // Check if it's already in PaginatedPage format
    if ('total' in firstPage && typeof (firstPage as { total: unknown }).total === 'number') {
      return (firstPage as unknown as PaginatedPage<T>).total;
    }

    // Extract from ResponseBacSiOi format
    const apiResponse = firstPage as ResponseBacSiOi<PaginatedData<T>> | null | undefined;
    return apiResponse?.data?.pagination?.total ?? 0;
  }, [data]);
  const totalPages = Math.ceil(totalItems / limit);
  const currentPage = size;
  const hasNextPage = currentPage < totalPages;

  // Track loading states
  const isLoadingMore = isValidating && size > 1;
  const isLoadingInitial = isLoading && size === 1;

  // Load more function - increments size
  const loadMore = useCallback(() => {
    if (hasNextPage && !isValidating) {
      setSize((prevSize) => prevSize + 1);
    }
  }, [hasNextPage, isValidating, setSize]);

  // Go to specific page
  // Note: useSWRInfinite loads pages sequentially, so this will load all pages up to the target
  const goToPage = useCallback(
    (page: number) => {
      if (page >= 1 && page <= totalPages && page !== currentPage && !isValidating) {
        setSize(page);
      }
    },
    [currentPage, totalPages, isValidating, setSize]
  );

  // Set new limit
  const setLimit = useCallback(
    (newLimit: number) => {
      if (newLimit > 0 && newLimit <= 100) {
        setLimitState(newLimit);
        // Reset all pages when changing limit
        setSize(1);
      }
    },
    [setSize]
  );

  // Refetch all pages
  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  // Reset pagination to page 1 and clear cache
  const reset = useCallback(() => {
    setSize(1);
    mutate(undefined, { revalidate: false });
  }, [setSize, mutate]);

  return {
    data: flattenedData,
    isLoading: isLoadingInitial,
    isLoadingMore,
    error,
    currentPage,
    totalPages,
    totalItems,
    hasNextPage,
    loadMore,
    goToPage,
    setLimit,
    refetch,
    reset
  };
}
