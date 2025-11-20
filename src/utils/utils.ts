import { useCallback, useEffect, useRef, useState } from 'react';

export function buildQuery(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });

  return `?${searchParams.toString()}`;
}

export function normalizeInteger(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num)) return null;
  const int = Math.trunc(num);
  if (int < 0) return null;
  return int;
}

const ACCEPTED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_BYTES = 10 * 1024 * 1024; // 10MB

export function isValidFile(file: File): { ok: boolean; error?: string } {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return { ok: false, error: 'Định dạng tệp không được hỗ trợ' };
  }
  if (file.size > MAX_BYTES) {
    return { ok: false, error: 'Dung lượng tệp vượt quá 10MB' };
  }
  return { ok: true };
}

export const getCurrentPosition = (options: PositionOptions) => {
  return new Promise<GeolocationPosition>((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position),
      (error) => reject(error),
      options
    );
  });
};

/**
 * Convert gender value to Vietnamese
 * @param gender - Gender value (male, female, or Vietnamese)
 * @returns Vietnamese gender string (Nam, Nữ) or original value
 */
export const getGenderVietnamese = (gender: string | undefined | null): string => {
  if (!gender) return '--';
  const lowerGender = gender.toLowerCase();
  if (lowerGender === 'male') return 'Nam';
  if (lowerGender === 'female') return 'Nữ';
  return gender; // Return as-is if already in Vietnamese or unknown value
};

export const useAsyncState = <T>(initialState?: T) => {
  const [state, setState] = useState<T | undefined>(initialState);
  const resolveState = useRef<() => void | undefined>(null);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
      resolveState.current = null;
    };
  }, []);

  useEffect(() => {
    if (resolveState.current) {
      resolveState.current?.();
    }
  }, [state]);

  const setAsyncState = useCallback((newState?: T, cb?: () => void) => {
    if (cb) {
      resolveState.current = cb;
    }
    setState(newState);
  }, []);

  return [state, setAsyncState] as const;
};
