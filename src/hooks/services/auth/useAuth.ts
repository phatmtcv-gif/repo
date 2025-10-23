import { accessTokenAtom, store, useMeAtom } from '@/atoms';
import { UseGetAPI, UsePostJSON } from '@/hooks/api';
import { LoginParams, LoginResponse, UserResponse } from '@/types/user';
import {
  STORAGE_REFRESH_TOKEN,
  STORAGE_TOKEN,
  STORAGE_TOKEN_EXPIRY,
  getLocalStorage,
  postJSON,
  setLocalStorage
} from '@/utils';

export const useLogin = () => {
  const postJSON = UsePostJSON();
  const { setAccessToken } = useMeAtom();

  return async ({ phone, password, device_id }: LoginParams): Promise<LoginResponse | null> => {
    const res = await postJSON<LoginResponse>('/api/v1/auth/login', {
      phone,
      password,
      device_id
    });

    if (res?.data?.access_token) {
      setLocalStorage(STORAGE_TOKEN, res.data.access_token);
      setAccessToken(res.data.access_token);
      setLocalStorage(STORAGE_REFRESH_TOKEN, res.data.refresh_token);
      setLocalStorage(STORAGE_TOKEN_EXPIRY, (Date.now() + res.data.expires_in * 1000).toString());
    }

    return res;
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
      body: JSON.stringify({ refresh_token: getLocalStorage(STORAGE_REFRESH_TOKEN, '') })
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
    return false;
  }
}
