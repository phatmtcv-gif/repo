import { useCallback } from 'react';

import { ResponseBacSiOi } from '@/types/utils';

import { useLogout } from '../services';
import { messageError } from '../utils/message';

export default function useApiGlobalError() {
  const { logout } = useLogout();

  const handleAPIGlobalError = useCallback(
    (error: ResponseBacSiOi<null>) => {
      messageError(error.message || 'An error occurred');
      console.log('error', error);

      switch (error?.reason) {
        case 'ERR_AUTH':
          logout();
          break;
      }
    },
    [logout]
  );

  return handleAPIGlobalError;
}
