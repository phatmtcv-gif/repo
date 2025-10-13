import { useCallback } from 'react';

import { patchJSON } from '@/utils';

import useApiGlobalError from './useApiGlobalError';

export default function usePatchJSON() {
  const errorHandler = useApiGlobalError();

  return useCallback(
    async (path: string, body?: unknown, options?: RequestInit) => {
      try {
        const res = await patchJSON<unknown>(path, {
          body: body !== undefined ? JSON.stringify(body) : undefined,
          headers: {
            'Content-Type': 'application/json',
            ...(options?.headers ?? {})
          },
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
