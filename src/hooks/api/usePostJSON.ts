import { useCallback } from 'react';

import { postJSON } from '@/utils';

import useApiGlobalError from './useApiGlobalError';

type RequestOptions = RequestInit;

type ApiResponse<T> = T;

type PostJSONFunction = <T>(path: string, body: unknown, options?: RequestOptions) => Promise<ApiResponse<T>>;

function usePostJSON(): PostJSONFunction {
  const errorHandler = useApiGlobalError();

  const handlePostJSON = useCallback(
    async <T>(path: string, body: unknown, options?: RequestOptions): Promise<ApiResponse<T>> => {
      try {
        const res = await postJSON(path, {
          body: JSON.stringify(body),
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

  return handlePostJSON;
}

export default usePostJSON;
