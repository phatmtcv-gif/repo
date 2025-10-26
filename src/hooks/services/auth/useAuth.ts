import useSWRMutation from 'swr/mutation';

import { accessTokenAtom, meAtom, store, useMeAtom } from '@/atoms';
import { UseGetAPI, UsePostJSON } from '@/hooks/api';
import {
  LoginDataResponse,
  LoginParams,
  LoginResponse,
  RegisterDoctorParams,
  RegisterParams,
  UserResponse
} from '@/types/user';
import {
  ROUTES,
  STORAGE_REFRESH_TOKEN,
  STORAGE_TOKEN,
  STORAGE_TOKEN_EXPIRY,
  getLocalStorage,
  postJSON,
  setLocalStorage
} from '@/utils';

export const useLogin = () => {
  const { setAccessToken } = useMeAtom();
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<LoginResponse | null | undefined, Error, string, LoginParams>(
    '/api/v1/auth/login',
    async (url: string, { arg }: { arg: LoginParams }) => {
      return postJSON<LoginResponse>(url, arg);
    }
  );

  const login = async (params: LoginParams): Promise<LoginDataResponse | null | undefined> => {
    const res = await originalTrigger(params);

    if (res?.data?.access_token) {
      setLocalStorage(STORAGE_TOKEN, res.data.access_token);
      setAccessToken(res.data.access_token);
      setLocalStorage(STORAGE_REFRESH_TOKEN, res.data.refresh_token);
      setLocalStorage(STORAGE_TOKEN_EXPIRY, (Date.now() + res.data.expires_in * 1000).toString());
    }

    return res?.data;
  };

  return {
    login,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useRegisterPatient = () => {
  const { setAccessToken } = useMeAtom();
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<LoginResponse | null, Error, string, RegisterParams>(
    '/api/v1/patient/register',
    async (url: string, { arg }: { arg: RegisterParams }) => {
      return postJSON<LoginResponse>(url, arg);
    }
  );

  const registerPatient = async (params: RegisterParams): Promise<LoginDataResponse | null | undefined> => {
    const res = await originalTrigger(params);

    if (res?.data?.access_token) {
      setLocalStorage(STORAGE_TOKEN, res.data.access_token);
      setAccessToken(res.data.access_token);
      setLocalStorage(STORAGE_REFRESH_TOKEN, res.data.refresh_token);
      setLocalStorage(STORAGE_TOKEN_EXPIRY, (Date.now() + res.data.expires_in * 1000).toString());
    }

    return res?.data;
  };

  return {
    registerPatient,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useRegisterDoctor = () => {
  const { setAccessToken } = useMeAtom();
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<LoginResponse | null, Error, string, RegisterDoctorParams>(
    '/api/v1/doctor/register',
    async (url: string, { arg }: { arg: RegisterDoctorParams }) => {
      return postJSON<LoginResponse>(url, arg);
    }
  );

  const registerDoctor = async (params: RegisterDoctorParams): Promise<LoginDataResponse | null | undefined> => {
    const res = await originalTrigger(params);

    if (res?.data?.access_token) {
      setLocalStorage(STORAGE_TOKEN, res.data.access_token);
      setAccessToken(res.data.access_token);
      setLocalStorage(STORAGE_REFRESH_TOKEN, res.data.refresh_token);
      setLocalStorage(STORAGE_TOKEN_EXPIRY, (Date.now() + res.data.expires_in * 1000).toString());
    }

    return res?.data;
  };

  return {
    registerDoctor,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useGetMe = () => {
  const getAPI = UseGetAPI();

  return async () => {
    const res = await getAPI<UserResponse>('/api/v1/account/me');

    return res;
  };
};

export async function handleRefreshToken() {
  try {
    const res = await postJSON<LoginResponse>('/api/v1/auth/refresh', {
      body: JSON.stringify({ refresh_token: getLocalStorage(STORAGE_REFRESH_TOKEN, ''), device_id: '' })
    });

    if (res?.data?.access_token) {
      setLocalStorage(STORAGE_TOKEN, res.data.access_token);
      store.set(accessTokenAtom, res.data.access_token);
      setLocalStorage(STORAGE_REFRESH_TOKEN, res.data.refresh_token);
      setLocalStorage(STORAGE_TOKEN_EXPIRY, (Date.now() + res.data.expires_in * 1000).toString());
    }
    return true;
  } catch (error) {
    console.log(error);
    handleLogout();
    return false;
  }
}

export function handleLogout() {
  store.set(accessTokenAtom, '');
  store.set(meAtom, undefined);
  window.localStorage.removeItem(STORAGE_TOKEN);
  window.localStorage.removeItem(STORAGE_REFRESH_TOKEN);
  window.localStorage.removeItem(STORAGE_TOKEN_EXPIRY);
  window.location.href = ROUTES.HOME;
}
