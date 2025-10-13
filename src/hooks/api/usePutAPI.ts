import { useCallback } from 'react';

import { putAPI } from '@/utils';

import useApiGlobalError from './useApiGlobalError';

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: string;
};

type ApiResponse<T> = T;

type PutAPIFunction = <T>(path: string, body: unknown, options?: RequestOptions) => Promise<ApiResponse<T>>;

export default function usePutAPI(): PutAPIFunction {
  const errorHandler = useApiGlobalError();

  return useCallback(
    async <T>(path: string, body: unknown, options?: RequestOptions): Promise<ApiResponse<T>> => {
      try {
        const res = await putAPI(path, {
          body: JSON.stringify(body || {}),
          ...options
        });
        return res as ApiResponse<T>;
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
