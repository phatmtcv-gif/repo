import { useCallback } from 'react';

// import { useIntl } from 'react-intl';

// import { useLogout, useRefreshToken } from '@/hooks/services';

import { messageError } from '../utils/message';

export default function useApiGlobalError() {
  // const { formatMessage } = useIntl();
  // const refreshToken = useRefreshToken();
  // const logout = useLogout();

  const handleAPIGlobalError = useCallback(
    (
      error: { status?: number; message?: string; code?: string; description?: string },
      responseError: { status?: number; code?: string; description?: string }
    ) => {
      messageError(error.description || responseError.description || 'An error occurred');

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
