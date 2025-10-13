import { useCallback } from 'react';

import { getAPI } from '@/utils';

import useApiGlobalError from './useApiGlobalError';

export default function useGetAPI() {
  const errorHandler = useApiGlobalError();

  return useCallback(
    async <T = unknown>(path: string, options?: RequestInit): Promise<T> => {
      try {
        const res = await getAPI<T>(path, options);
        return res;
      } catch (error) {
        if (error instanceof Error && 'response' in error) {
          const response = error.response as Response;
          const errorResponse = await response.json();
          await errorHandler(errorResponse, response);
        }
        throw error;
      }
    },
    [errorHandler]
  );
}
