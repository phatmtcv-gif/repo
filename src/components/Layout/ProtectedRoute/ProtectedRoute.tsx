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
  const { data, isLoading } = useGetMe();
  const { accessToken, meInfo } = useMeAtom();
  const { openModal } = useGetModalAtom();

  useEffect(() => {
    if (!accessToken) {
      openModal(MODAL_TYPES.LOGIN_MODAL);
    }
  }, [accessToken, openModal]);

  // While loading or if no access token
  if (!accessToken) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  if (isLoading || !meInfo) {
    return null; // Or a loading spinner
  }

  return <>{children}</>;
};

export default ProtectedRoute;
