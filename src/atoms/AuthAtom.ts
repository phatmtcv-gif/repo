import { atom, useAtom } from 'jotai';

import { useCallback } from 'react';

import { Profile } from '@/types/user';
import { STORAGE_TOKEN, getLocalStorage } from '@/utils';

export const meAtom = atom<Profile>();
export const accessTokenAtom = atom(getLocalStorage(STORAGE_TOKEN, ''));

export const useMeAtom = () => {
  const [meInfo, setMe] = useAtom(meAtom);
  const [accessToken, setAccessToken] = useAtom(accessTokenAtom);

  const setMeInfo = useCallback(
    (info?: Profile) => {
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
