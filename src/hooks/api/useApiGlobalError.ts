import { useCallback } from 'react';

import { ResponseBacSiOi } from '@/types/utils';

// import { useIntl } from 'react-intl';

// import { useLogout, useRefreshToken } from '@/hooks/services';

// import { messageError } from '../utils/message';

export default function useApiGlobalError() {
  // const { formatMessage } = useIntl();
  // const refreshToken = useRefreshToken();
  // const logout = useLogout();

  const handleAPIGlobalError = useCallback(
    (error: ResponseBacSiOi<null>) => {
      // messageError(error.message || 'An error occurred');
      console.log('error', error);

      // switch (error?.code ?? responseError?.code) {
      //   case ERROR_CODE_KEYS.AUTH_EXPIRED_TOKEN:
      //     refreshToken();
      //     break;
      //   case ERROR_CODE_KEYS.AUTH_INVALID_TOKEN:
      //     logout();
      //     break;
      // }
    },
    // [refreshToken, logout, formatMessage]
    []
  );

  return handleAPIGlobalError;
}
