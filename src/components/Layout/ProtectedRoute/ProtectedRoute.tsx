import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';

import { useGetModalAtom, useMeAtom } from '@/atoms';
import { useGetMe } from '@/hooks';
import { MODAL_TYPES, ROUTES } from '@/utils';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
  redirectTo?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const getMe = useGetMe();
  const { accessToken, setMeInfo, meInfo } = useMeAtom();
  const { openModal } = useGetModalAtom();

  const fetchMe = async () => {
    try {
      const res = await getMe();
      if (res.data) {
        setMeInfo(res.data);
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error);
      openModal(MODAL_TYPES.LOGIN_MODAL);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchMe();
    } else {
      openModal(MODAL_TYPES.LOGIN_MODAL);
    }

    console.log('accessToken', accessToken);
  }, [accessToken]);

  if (meInfo) {
    return <>{children}</>;
  }

  return <Navigate to={ROUTES.HOME} replace />;
};

export default ProtectedRoute;
