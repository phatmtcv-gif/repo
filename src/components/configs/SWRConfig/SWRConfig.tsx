import { SWRConfig } from 'swr';

import { UseApiGlobalError } from '@/hooks';
import { getAPI } from '@/utils';

function Swr({ children }: { children: React.ReactNode }) {
  const errorHandler = UseApiGlobalError();

  return (
    <SWRConfig
      value={{
        // errorRetryCount: 1,
        // shouldRetryOnError: true,
        revalidateOnFocus: false,
        // revalidateIfStale: true,
        fetcher: getAPI,
        onError: async (error) => {
          const errorResponse = await error.response?.json();
          errorHandler(errorResponse?.error);
        }
        // onErrorRetry: (error, _, __, revalidate, { retryCount }) => {
        //   if (retryCount > 1) return;

        //   if (error?.response?.status === 401 && error?.response?.message === 'Unauthorized')
        //     return setTimeout(() => revalidate({ retryCount }), 1000);
        //   return;
        // }
      }}
    >
      {children}
    </SWRConfig>
  );
}

export default Swr;
