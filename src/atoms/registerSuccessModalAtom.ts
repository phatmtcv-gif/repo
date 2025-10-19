import { atom, useAtom } from 'jotai';

import { useCallback } from 'react';

export interface RegisterSuccessModalState {
  isVisible: boolean;
}

export const registerSuccessModalAtom = atom<RegisterSuccessModalState>({
  isVisible: false
});

export const useRegisterSuccessModalAtom = () => {
  const [modalState, setModalState] = useAtom(registerSuccessModalAtom);

  const openRegisterSuccessModal = useCallback(() => {
    setModalState({ isVisible: true });
  }, [setModalState]);

  const closeRegisterSuccessModal = useCallback(() => {
    setModalState({ isVisible: false });
  }, [setModalState]);

  return {
    modalState,
    isVisibleRegisterSuccessModal: modalState.isVisible,
    openRegisterSuccessModal,
    closeRegisterSuccessModal
  };
};
