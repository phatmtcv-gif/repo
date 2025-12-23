import { atom, useAtom } from 'jotai';

import { useCallback } from 'react';

import { ModalType } from '@/types/utils';

export const ModalAtom = atom<ModalType>(null);

export const useGetModalAtom = () => {
  const [isVisibleModal, setVisibleModal] = useAtom(ModalAtom);

  const openModal = useCallback(
    (type: ModalType) => {
      setVisibleModal(type);
    },
    [setVisibleModal]
  );

  const closeModal = useCallback(() => {
    setVisibleModal(null);
  }, [setVisibleModal]);

  return {
    isVisibleModal,
    openModal,
    closeModal
  };
};
