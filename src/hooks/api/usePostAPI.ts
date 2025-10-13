import { useCallback } from 'react';

import { postAPI } from '@/utils';

import useApiGlobalError from './useApiGlobalError';

// Define types for the parameters and return values
type PostAPIOptions = {
  headers?: Record<string, string>;
  signal?: AbortSignal;
  [key: string]: unknown;
};

export default function usePostAPI() {
  const errorHandler = useApiGlobalError();

  return useCallback(
    async <T extends object = Record<string, unknown>, E extends object = Record<string, unknown>>(
      path: string,
      body?: unknown,
      options?: PostAPIOptions
    ): Promise<T> => {
      try {
        const requestBody: BodyInit | undefined = body !== undefined ? JSON.stringify(body) : undefined;

        const res = await postAPI<T>(path, {
          body: requestBody,
          headers: {
            'Content-Type': 'application/json',
            ...(options?.headers ?? {})
          },
          ...options
        });
        return res;
      } catch (error: unknown) {
        if (error instanceof Error && 'response' in error) {
          const response = error.response as Response;
          const errorResponse = (await response.json()) as E;
          errorHandler(errorResponse, { status: response.status });
          throw errorResponse;
        }
        throw error;
      }
    },
    [errorHandler]
  );
}
