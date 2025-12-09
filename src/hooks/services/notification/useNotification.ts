import { useCallback, useMemo, useRef } from 'react';

import useSWR from 'swr';
import useSWRInfinite, { SWRInfiniteKeyLoader } from 'swr/infinite';

import { UseGetAPI } from '@/hooks/api';
import usePutJSON from '@/hooks/api/usePutJSON';
import { NotificationCountResponse, NotificationItem, NotificationListResponse } from '@/types/notification';

import { API_ENDPOINTS } from '../constants';

export interface UseNotificationsOptions {
  /**
   * Page size (limit)
   * @default 20
   */
  limit?: number;
  /**
   * Whether to enable fetching (for lazy loading)
   * @default true
   */
  enabled?: boolean;
  /**
   * SWR config overrides
   */
  swr?: {
    revalidateOnFocus?: boolean;
    revalidateIfStale?: boolean;
    revalidateOnReconnect?: boolean;
  };
  /**
   * If true, avoid reusing SWR cache between different hook instances
   * by adding a unique cache-buster query param per hook instance.
   */
  disableCache?: boolean;
}

/**
 * Hook to fetch paginated list of notifications with infinite scroll support
 *
 * @example
 * const { items, isLoading, loadMore, isReachingEnd } = useNotifications({
 *   limit: 20,
 *   enabled: true
 * });
 */
export const useNotifications = ({
  limit = 20,
  enabled = true,
  swr,
  disableCache = false
}: UseNotificationsOptions = {}) => {
  const getApi = UseGetAPI();

  // Unique id per hook instance when cache is disabled
  const cacheBusterRef = useRef<string | undefined>(disableCache ? Date.now().toString() : undefined);

  // SWR getKey: returns null when we should stop loading
  const getKey: SWRInfiniteKeyLoader = useCallback(
    (pageIndex, previousPageData: NotificationListResponse | null) => {
      // If enabled is false, don't fetch
      if (!enabled) {
        return null;
      }

      // If we've reached the end (server returned 0 results), stop
      if (previousPageData && previousPageData.data?.results?.length === 0) {
        return null;
      }

      const qs = new URLSearchParams();
      qs.set('page', String(pageIndex + 1)); // 1-based pages on the API
      qs.set('limit', String(limit));
      if (cacheBusterRef.current) {
        qs.set('cb', cacheBusterRef.current);
      }
      return `${API_ENDPOINTS.NOTIFICATIONS}?${qs.toString()}`;
    },
    [enabled, limit]
  );

  const { data, error, isLoading, size, setSize, mutate, isValidating } = useSWRInfinite<NotificationListResponse>(
    getKey,
    (url: string) => getApi<NotificationListResponse>(url),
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
  const items: NotificationItem[] = useMemo(
    () => (data ? data.flatMap((page) => page?.data?.results ?? []) : []),
    [data]
  );

  // Derived paging flags
  const isEmpty = data?.[0]?.data?.results?.length === 0;
  const isLoadingInitial = isLoading && !data;
  const isLoadingMore = isLoadingInitial || (size > 0 && data && typeof data[size - 1] === 'undefined');
  const isReachingEnd = isEmpty || (data?.[data.length - 1]?.data?.results?.length ?? 0) < limit;
  const hasNextPage = !isReachingEnd;

  // Helpers
  const loadMore = useCallback(() => {
    if (!isReachingEnd && !isValidating) {
      // Only fetch the next page, don't refetch existing pages
      setSize((prevSize) => prevSize + 1);
    }
  }, [isReachingEnd, isValidating, setSize]);

  const refreshAll = useCallback(() => mutate(), [mutate]);

  const refreshFirstPage = useCallback(() => {
    // Reset to page 1 (this will clear pages after the first one)
    setSize(1);
    // Revalidate only the first page
    mutate(undefined, { revalidate: true });
  }, [mutate, setSize]);

  // Optimistic single-item updater by id
  const mutateItem = useCallback(
    <K extends keyof NotificationItem>(id: number, patch: Pick<NotificationItem, K> | Partial<NotificationItem>) => {
      mutate(
        (current) => {
          if (!current) return current;
          return current.map((page) => {
            if (!page?.data?.results) return page;
            return {
              ...page,
              data: {
                ...page.data,
                results: page.data.results.map((it) => (it.id === id ? { ...it, ...patch } : it))
              }
            };
          });
        },
        { revalidate: false }
      );
    },
    [mutate]
  );

  // Optimistic all-items updater
  const mutateAllItems = useCallback(
    (patch: Partial<NotificationItem>) => {
      mutate(
        (current) => {
          if (!current) return current;
          return current.map((page) => {
            if (!page?.data?.results) return page;
            return {
              ...page,
              data: {
                ...page.data,
                results: page.data.results.map((it) => ({ ...it, ...patch }))
              }
            };
          });
        },
        { revalidate: false }
      );
    },
    [mutate]
  );

  return {
    items,
    isLoading: isLoadingInitial,
    isLoadingMore,
    isReachingEnd,
    hasNextPage,
    error,
    loadMore,
    refreshAll,
    refreshFirstPage,
    mutateItem,
    mutateAllItems,
    mutate
  };
};

export interface UseNotificationCountOptions {
  /**
   * Interval in milliseconds to automatically refetch count
   * @default 30000 (30 seconds)
   */
  refreshInterval?: number;
}

/**
 * Hook to fetch notification count (total and unread)
 * Automatically refetches count at specified interval
 *
 * @example
 * const { total, unread, isLoading } = useNotificationCount();
 *
 * @example
 * // Custom refresh interval (60 seconds)
 * const { total, unread } = useNotificationCount({ refreshInterval: 60000 });
 */
export const useNotificationCount = ({ refreshInterval = 30000 }: UseNotificationCountOptions = {}) => {
  const getApi = UseGetAPI();

  const { data, error, isLoading, mutate } = useSWR<NotificationCountResponse>(
    API_ENDPOINTS.NOTIFICATIONS_COUNT,
    () => getApi<NotificationCountResponse>(API_ENDPOINTS.NOTIFICATIONS_COUNT),
    {
      revalidateOnFocus: true,
      revalidateIfStale: true,
      revalidateOnReconnect: true,
      refreshInterval: refreshInterval > 0 ? refreshInterval : undefined
    }
  );

  return {
    total: data?.data?.total ?? 0,
    unread: data?.data?.unread ?? 0,
    isLoading,
    error,
    mutate
  };
};

/**
 * Hook to mark notifications as read
 *
 * @example
 * const markAsRead = useMarkNotificationsAsRead();
 * await markAsRead([1, 2, 3]);
 */
export const useMarkNotificationsAsRead = () => {
  const putAPI = usePutJSON();

  const markNotificationsAsRead = useCallback(
    async (notificationIds: number[]): Promise<void> => {
      await putAPI<{ message?: string }>(API_ENDPOINTS.NOTIFICATIONS_READ, {
        notification_ids: notificationIds
      });
    },
    [putAPI]
  );

  return markNotificationsAsRead;
};

/**
 * Hook to mark all notifications as read
 *
 * @example
 * const markAllAsRead = useMarkAllNotificationsAsRead();
 * await markAllAsRead();
 */
export const useMarkAllNotificationsAsRead = () => {
  const putJSON = usePutJSON();

  const markAllAsRead = useCallback(async (): Promise<void> => {
    await putJSON<{ message?: string }>(API_ENDPOINTS.NOTIFICATIONS_READ, {
      mark_read_all: true
    });
  }, [putJSON]);

  return markAllAsRead;
};
