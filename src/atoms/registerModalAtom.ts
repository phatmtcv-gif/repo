import { atom, useAtom } from 'jotai';

import { useCallback } from 'react';

export const registerModalAtom = atom<boolean>(false);

export const useGetRegisterModalAtom = () => {
  const [isVisibleRegisterModal, setVisibleRegisterModal] = useAtom(registerModalAtom);

  const openRegisterModal = useCallback(() => {
    setVisibleRegisterModal(true);
  }, [setVisibleRegisterModal]);

  const closeRegisterModal = useCallback(() => {
    setVisibleRegisterModal(false);
  }, [setVisibleRegisterModal]);

  return {
    isVisibleRegisterModal,
    openRegisterModal,
    closeRegisterModal
  };
};
