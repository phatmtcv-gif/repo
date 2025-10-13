import { useCallback } from 'react';

import { patchAPI } from '@/utils';

import useApiGlobalError from './useApiGlobalError';

export default function usePatchAPI() {
  const errorHandler = useApiGlobalError();

  return useCallback(
    async (path: string, body?: unknown, options?: RequestInit) => {
      try {
        const requestBody = body !== null ? body : undefined;
        const res = await patchAPI<unknown>(path, {
          body: requestBody as BodyInit | null | undefined,
          ...options
        });
        return res;
      } catch (error) {
        if (error instanceof Error && 'response' in error) {
          const response = error.response as Response;
          const errorResponse = await response?.json();

          errorHandler(errorResponse, response);
          throw errorResponse;
        }
        throw error;
      }
    },
    [errorHandler]
  );
}
