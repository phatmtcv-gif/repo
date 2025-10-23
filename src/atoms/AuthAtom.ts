import { atom, useAtom } from 'jotai';

import { useCallback } from 'react';

import { User } from '@/types/user';
import { STORAGE_TOKEN, getLocalStorage } from '@/utils';

export const meAtom = atom<User>();
export const accessTokenAtom = atom(getLocalStorage(STORAGE_TOKEN, ''));

export const useMeAtom = () => {
  const [meInfo, setMe] = useAtom(meAtom);
  const [accessToken, setAccessToken] = useAtom(accessTokenAtom);

  const setMeInfo = useCallback(
    (info?: User) => {
      setMe(info);
    },
    [setMe]
  );

  return {
    meInfo,
    setMeInfo,
    accessToken,
    setAccessToken
  };
};
