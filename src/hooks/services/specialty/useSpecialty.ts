import useSWR from 'swr';

import { UseGetAPI } from '@/hooks/api';
import { SpecialtiesResponse } from '@/types/specialty';

import { API_ENDPOINTS } from '../constants';

export const useSpecialties = () => {
  const getAPI = UseGetAPI();

  const { data, error, isLoading, mutate } = useSWR<SpecialtiesResponse>(API_ENDPOINTS.SPECIALTIES, getAPI, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false
  });

  return {
    specialties: data?.data?.specialties || [],
    isLoading,
    error: error || null,
    refetch: mutate
  };
};
