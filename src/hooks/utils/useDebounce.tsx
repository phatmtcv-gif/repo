import { useEffect, useState } from 'react';

/**
 * A custom hook that delays updating a value until a specified delay has passed
 * since the last change, useful for preventing excessive function calls.
 *
 * @param value The value to debounce
 * @param delay The delay in milliseconds (default: 500ms)
 * @returns The debounced value
 *
 * @example
 * // Usage in a component:
 * const [searchText, setSearchText] = useState('');
 * const debouncedSearchText = useDebounce(searchText, 300);
 *
 * // Effect runs only when debouncedSearchText changes
 * useEffect(() => {
 *   // Perform search operation here
 *   searchApi(debouncedSearchText);
 * }, [debouncedSearchText]);
 */
function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
