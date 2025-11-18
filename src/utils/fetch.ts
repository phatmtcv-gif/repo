import { handleRefreshToken } from '@/hooks';

import { BASE_API_URL, STORAGE_TOKEN } from './constants';
// import { ROUTES } from './pathRoutes';
import { getLocalStorage } from './storage';

export class HttpError extends Error {
  response: Response;

  constructor(response: Response) {
    const { status, statusText } = response;
    super(statusText || String(status));
    this.name = 'HttpError';
    this.response = response;
  }
}

// Paths that should skip token refresh on 401 errors
const PATHS_TO_SKIP_REFRESH = [
  '/api/v1/auth/refresh',
  '/api/v1/auth/login',
  '/api/v1/auth/register',
  '/api/v1/auth/password',
  '/api/v1/auth/otp'
  // Add more paths here as needed
] as const;

/**
 * Checks if a path should be ignored when handling 401 errors
 */
function shouldSkipRefresh(path: string): boolean {
  return PATHS_TO_SKIP_REFRESH.some((skipPath) => path.startsWith(skipPath));
}

function newHeaders(headerOptions?: HeadersInit): Headers {
  return new Headers(headerOptions);
}

function getHeaders(headerOptions?: HeadersInit): Headers {
  const token = getLocalStorage(STORAGE_TOKEN, '');
  const headers = newHeaders({
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headerOptions
  });
  return headers;
}

function getJSONHeaders(headerOptions?: HeadersInit): Headers {
  const headers = getHeaders(headerOptions);
  headers.set('Content-Type', 'application/json');
  return headers;
}

// function isTokenExpired(): boolean {
//   const expiryTime = parseInt(getLocalStorage(STORAGE_TOKEN_EXPIRY, '0'), 10);
//   return Date.now() > expiryTime - 30000;
// }

interface RequestOptions extends RequestInit {
  host?: string;
  responseType?: 'json' | 'text' | 'blob';
  skipTokenRefresh?: boolean;
}

// function isTokenExpired(): boolean {
//   const expiryTime = parseInt(getLocalStorage(STORAGE_TOKEN_EXPIRY, '0'), 10);
//   return Date.now() > expiryTime - 3000;
// }

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const {
    headers,
    method = 'GET',
    host = BASE_API_URL,
    responseType = 'json',
    skipTokenRefresh = false,
    ...restOptions
  } = options;

  // if (!skipTokenRefresh && getLocalStorage(STORAGE_TOKEN, '') && isTokenExpired()) {
  //   const refreshSuccessful = await handleRefreshToken();
  //   if (!refreshSuccessful) {
  //     window.location.href = ROUTES.HOME;
  //   }
  // }

  const apiURL = `${host}${path}`;
  const requestOptions: RequestInit = {
    method,
    headers,
    ...restOptions
  };

  const response = await fetch(apiURL, requestOptions);
  if (response.status === 401 && !skipTokenRefresh && !shouldSkipRefresh(path)) {
    const refreshSuccessful = await handleRefreshToken();

    if (refreshSuccessful) {
      return request<T>(path, {
        ...options,
        headers: getHeaders(options.headers),
        skipTokenRefresh: true
      });
    }
  }

  if (response.ok) {
    // add response status code to the response
    const responseData = await response[responseType]();
    return {
      ...responseData,
      status: response.status
    } as T;
  }

  throw new HttpError(response);
}

export function getAPI<T>(path: string, options: Partial<RequestOptions> = {}): Promise<T> {
  return request<T>(path, {
    method: 'GET',
    headers: getHeaders(options.headers),
    ...options
  });
}

export function postAPI<T>(path: string, options: Partial<RequestOptions & { body?: BodyInit }> = {}): Promise<T> {
  return request<T>(path, {
    method: 'POST',
    headers: getHeaders(options.headers),
    body: options.body,
    ...options
  });
}

export function postJSON<T>(path: string, options: Partial<RequestOptions & { body?: unknown }> = {}): Promise<T> {
  return request<T>(path, {
    method: 'POST',
    headers: getJSONHeaders(options.headers),
    body: JSON.stringify(options.body ?? {}),
    ...options
  });
}

export function putAPI<T>(path: string, options: Partial<RequestOptions & { body?: BodyInit }> = {}): Promise<T> {
  return request<T>(path, {
    method: 'PUT',
    headers: getHeaders(options.headers),
    body: options.body,
    ...options
  });
}

export function putJSON<T>(path: string, options: Partial<RequestOptions & { body?: unknown }> = {}): Promise<T> {
  return request<T>(path, {
    method: 'PUT',
    headers: getJSONHeaders(options.headers),
    body: JSON.stringify(options.body ?? {}),
    ...options
  });
}

export function patchAPI<T>(
  path: string,
  options: Partial<RequestOptions & { body?: BodyInit | null }> = {}
): Promise<T> {
  return request<T>(path, {
    method: 'PATCH',
    headers: getHeaders(options.headers),
    body: options.body ?? undefined,
    ...options
  });
}

export function patchJSON<T>(path: string, options: Partial<RequestOptions & { body?: unknown }> = {}): Promise<T> {
  return request<T>(path, {
    method: 'PATCH',
    headers: getJSONHeaders(options.headers),
    body: JSON.stringify(options.body ?? {}),
    ...options
  });
}

export function deleteAPI<T>(path: string, options: Partial<RequestOptions> = {}): Promise<T> {
  return request<T>(path, {
    method: 'DELETE',
    headers: getHeaders(options.headers),
    ...options
  });
}
