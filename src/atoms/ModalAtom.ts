import { atom, useAtom } from 'jotai';

import { useCallback } from 'react';

import { ModalType } from '@/types/utils';
import { Role } from '@/types/user';

export const ModalAtom = atom<ModalType>(null);
export const RegisterRoleAtom = atom<Role | null>(null);

export const useGetModalAtom = () => {
  const [isVisibleModal, setVisibleModal] = useAtom(ModalAtom);
  const [registerRole, setRegisterRole] = useAtom(RegisterRoleAtom);

  const openModal = useCallback(
    (type: ModalType) => {
      setVisibleModal(type);
    },
    [setVisibleModal]
  );

  const closeModal = useCallback(() => {
    setVisibleModal(null);
  }, [setVisibleModal]);

  const setRegistrationRole = useCallback(
    (role: Role | null) => {
      setRegisterRole(role);
    },
    [setRegisterRole]
  );

  return {
    isVisibleModal,
    openModal,
    closeModal,
    registerRole,
    setRegistrationRole
  };
};
