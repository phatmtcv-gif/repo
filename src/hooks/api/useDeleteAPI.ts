import { useCallback } from 'react';

import { deleteAPI } from '@/utils';

import useApiGlobalError from './useApiGlobalError';

export default function useDeleteAPI() {
  const errorHandler = useApiGlobalError();

  return useCallback(
    async <T>(path: string, options?: RequestInit): Promise<T> => {
      try {
        const res = await deleteAPI<T>(path, options);
        return res;
      } catch (error) {
        if (error instanceof Error && 'response' in error) {
          const response = error.response as Response;
          const errorResponse = await response?.json();

          await errorHandler(errorResponse, response);
          throw errorResponse;
        }
        throw error;
      }
    },
    [errorHandler]
  );
}
