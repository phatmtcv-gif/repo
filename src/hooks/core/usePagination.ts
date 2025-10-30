import { useCallback, useMemo, useState } from 'react';

import useSWRInfinite from 'swr/infinite';

export interface PaginationResponse<T> {
  data: T[];
  total: number;
}

export interface UsePaginationOptions<T> {
  endpoint: string;
  limit?: number;
  enabled?: boolean;
  fetcher: (key: string) => Promise<PaginationResponse<T>>;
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
}

/**
 * Generic pagination hook using SWR Infinite
 *
 * @template T - The type of items in the paginated data
 * @param options - Configuration options
 * @returns Pagination state and controls
 *
 * @example
 * // Using the hook with a fetcher
 * import { UseGetAPI } from '@/hooks/api';
 *
 * const getApi = UseGetAPI();
 * const { data, isLoading, loadMore, hasNextPage } = usePagination<Doctor>({
 *   endpoint: '/api/v1/doctors',
 *   limit: 10,
 *   fetcher: getApi
 * });
 */
export function usePagination<T>({
  endpoint,
  limit: initialLimit = 10,
  enabled = true,
  fetcher
}: UsePaginationOptions<T>): UsePaginationResult<T> {
  const [limit, setLimitState] = useState(initialLimit);

  const getApiKey = useCallback(
    (pageIndex: number, previousPageData: PaginationResponse<T> | null) => {
      // If enabled is false, don't fetch
      if (!enabled) return null;

      // If reached the end (no more data on previous page), don't fetch anymore
      if (previousPageData && previousPageData.data.length === 0) return null;

      // Check if we've loaded all available items
      if (previousPageData) {
        const totalLoaded = pageIndex * limit;
        if (totalLoaded >= previousPageData.total) return null;
      }

      // SWR Infinite uses 0-indexed pages, API uses 1-indexed
      return `${endpoint}?page=${pageIndex + 1}&limit=${limit}`;
    },
    [endpoint, limit, enabled]
  );

  const { data, error, isLoading, isValidating, size, setSize, mutate } = useSWRInfinite<PaginationResponse<T>>(
    getApiKey,
    fetcher,
    {
      revalidateOnFocus: false
    }
  );

  // Flatten all pages into a single array
  const flattenedData = useMemo(() => {
    return data ? data.flatMap((page) => page?.data || []) : [];
  }, [data]);

  // Calculate derived states from the first page (which has total count)
  const totalItems = data?.[0]?.total || 0;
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
    refetch
  };
}

