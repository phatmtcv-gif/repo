import useSWR from 'swr';
import { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { accessTokenAtom, store, useMeAtom } from '@/atoms';
import { UseGetAPI, UsePostJSON } from '@/hooks/api';
import {
  LoginDataResponse,
  LoginParams,
  LoginResponse,
  RegisterParams,
  RegisterPharmacyParams,
  UserResponse
} from '@/types/user';
import {
  STORAGE_REFRESH_TOKEN,
  STORAGE_TOKEN,
  STORAGE_TOKEN_EXPIRY,
  getLocalStorage,
  postJSON,
  setLocalStorage
} from '@/utils';

import { API_ENDPOINTS } from '../constants';

export const useLogin = () => {
  const { setAccessToken } = useMeAtom();
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<LoginResponse | null | undefined, Error, string, LoginParams>(
    API_ENDPOINTS.LOGIN,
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

      // Refetch profile after login using SWR
      await mutate(API_ENDPOINTS.PROFILE);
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
    API_ENDPOINTS.REGISTER_PATIENT,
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

      // Refetch profile after registration using SWR
      await mutate(API_ENDPOINTS.PROFILE);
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
  } = useSWRMutation<LoginResponse | null, Error, string, RegisterParams>(
    API_ENDPOINTS.REGISTER_DOCTOR,
    async (url: string, { arg }: { arg: RegisterParams }) => {
      return postJSON<LoginResponse>(url, arg);
    }
  );

  const registerDoctor = async (params: RegisterParams): Promise<LoginDataResponse | null | undefined> => {
    const res = await originalTrigger(params);

    if (res?.data?.access_token) {
      setLocalStorage(STORAGE_TOKEN, res.data.access_token);
      setAccessToken(res.data.access_token);
      setLocalStorage(STORAGE_REFRESH_TOKEN, res.data.refresh_token);
      setLocalStorage(STORAGE_TOKEN_EXPIRY, (Date.now() + res.data.expires_in * 1000).toString());

      // Refetch profile after registration using SWR
      await mutate(API_ENDPOINTS.PROFILE);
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

export const useRegisterPharmacy = () => {
  const { setAccessToken } = useMeAtom();
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<LoginResponse | null, Error, string, RegisterPharmacyParams>(
    API_ENDPOINTS.REGISTER_PHARMACY,
    async (url: string, { arg }: { arg: RegisterPharmacyParams }) => {
      return postJSON<LoginResponse>(url, arg);
    }
  );

  const registerPharmacy = async (params: RegisterPharmacyParams): Promise<LoginDataResponse | null | undefined> => {
    const res = await originalTrigger(params);

    if (res?.data?.access_token) {
      setLocalStorage(STORAGE_TOKEN, res.data.access_token);
      setAccessToken(res.data.access_token);
      setLocalStorage(STORAGE_REFRESH_TOKEN, res.data.refresh_token);
      setLocalStorage(STORAGE_TOKEN_EXPIRY, (Date.now() + res.data.expires_in * 1000).toString());

      // Refetch profile after registration using SWR
      await mutate(API_ENDPOINTS.PROFILE);
    }

    return res?.data;
  };

  return {
    registerPharmacy,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useGetMe = () => {
  const { accessToken } = useMeAtom();
  const { setMeInfo } = useMeAtom();

  const {
    data,
    error,
    isLoading,
    mutate: mutateProfile
  } = useSWR<UserResponse>(accessToken ? API_ENDPOINTS.PROFILE : null, UseGetAPI(), {
    onSuccess: (data) => {
      if (data?.data) {
        setMeInfo(data.data);
      }
    },
    revalidateOnFocus: false
  });

  const refetchProfile = async () => {
    await mutateProfile();
  };

  return {
    data,
    error,
    isLoading,
    refetchProfile
  };
};

export async function handleRefreshToken() {
  try {
    const res = await postJSON<LoginResponse>(API_ENDPOINTS.REFRESH_TOKEN, {
      body: JSON.stringify({ refresh_token: getLocalStorage(STORAGE_REFRESH_TOKEN, '') })
    });

    if (res?.data?.access_token) {
      setLocalStorage(STORAGE_TOKEN, res.data.access_token);
      store.set(accessTokenAtom, res.data.access_token);
      setLocalStorage(STORAGE_REFRESH_TOKEN, res.data.refresh_token);
      setLocalStorage(STORAGE_TOKEN_EXPIRY, (Date.now() + res.data.expires_in * 1000).toString());
      return true;
    } else {
      localStorage.removeItem(STORAGE_TOKEN);
      localStorage.removeItem(STORAGE_REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_TOKEN_EXPIRY);
      store.set(accessTokenAtom, '');
      return false;
    }
  } catch {
    return false;
  }
}

export const useLogout = () => {
  const { setAccessToken } = useMeAtom();
  const { setMeInfo } = useMeAtom();

  const logout = () => {
    // Clear tokens from storage
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_TOKEN_EXPIRY);

    // Note: We do NOT clear remember me data here
    // The whole point of "remember me" is to persist across logout/login cycles
    // Users can clear it by unchecking the checkbox during login

    // Clear from atom state
    setAccessToken('');
    setMeInfo(undefined);

    // Clear SWR cache
    mutate(API_ENDPOINTS.PROFILE, undefined, false);

    // Redirect to home or reload
    window.location.href = '/';
  };

  return { logout };
};
