import { useEffect, useState } from 'react';

export const useIsMobile = (maxWidth: number = 767) => {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(`(max-width: ${maxWidth}px)`).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia(`(max-width: ${maxWidth}px)`);

    const handleChange = (event: MediaQueryListEvent | MediaQueryList) => {
      setIsMobile('matches' in event ? event.matches : (event as MediaQueryList).matches);
    };

    handleChange(mediaQuery);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange as (ev: MediaQueryListEvent) => void);
    } else {
      // Safari
      // eslint-disable-next-line deprecation/deprecation
      mediaQuery.addListener(handleChange as (ev: MediaQueryListEvent) => void);
    }

    return () => {
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleChange as (ev: MediaQueryListEvent) => void);
      } else {
        // Safari
        // eslint-disable-next-line deprecation/deprecation
        mediaQuery.removeListener(handleChange as (ev: MediaQueryListEvent) => void);
      }
    };
  }, [maxWidth]);

  return isMobile;
};
