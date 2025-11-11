import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';

import { UseDeleteAPI, UseGetAPI, UsePostJSON, UsePutJSON } from '@/hooks/api';
import {
  CheckMyReviewParams,
  CheckMyReviewResponse,
  CreateReviewParams,
  CreateReviewResponse,
  DeleteReviewParams,
  DeleteReviewResponse,
  ListReviewsParams,
  ListReviewsResponse,
  UpdateReviewParams,
  UpdateReviewResponse
} from '@/types/review';
import { ROLES, buildQuery } from '@/utils';

import { API_ENDPOINTS } from '../constants';

export const useCheckMyReview = ({
  page,
  limit,
  appointment_id,
  doctor_id,
  role = ROLES.PATIENT
}: CheckMyReviewParams) => {
  const params = buildQuery({ page, limit, appointment_id, doctor_id });
  const {
    data,
    error,
    isLoading,
    mutate: mutateCheckMyReview
  } = useSWR<CheckMyReviewResponse>(role === ROLES.PATIENT ? `${API_ENDPOINTS.REVIEW}${params}` : null, UseGetAPI(), {
    revalidateOnFocus: false
  });

  const refetchCheckMyReview = async () => {
    await mutateCheckMyReview();
  };

  return {
    data,
    error,
    isLoading,
    refetchCheckMyReview
  };
};

export const useListReviews = ({ doctor_id, page, limit }: ListReviewsParams) => {
  const params = buildQuery({ page, limit });
  const {
    data,
    error,
    isLoading,
    mutate: mutateListReviews
  } = useSWR<ListReviewsResponse>(
    `${API_ENDPOINTS.GET_DOCTOR_REVIEWS.replace(':id', doctor_id.toString())}${params}`,
    UseGetAPI(),
    {
      revalidateOnFocus: false
    }
  );

  const refetchListReviews = async () => {
    await mutateListReviews();
  };

  return {
    data,
    error,
    isLoading,
    refetchListReviews
  };
};

export const useCreateReview = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<CreateReviewResponse, Error, string, CreateReviewParams>(
    API_ENDPOINTS.REVIEW,
    async (url: string, { arg }) => {
      return postJSON<CreateReviewResponse>(url, arg);
    }
  );

  const createReview = async (params: CreateReviewParams): Promise<CreateReviewResponse> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    createReview,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useUpdateReview = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<UpdateReviewResponse, Error, string, UpdateReviewParams>(
    API_ENDPOINTS.UPDATE_REVIEW,
    async (url: string, { arg }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id, ...params } = arg;
      return putJSON<UpdateReviewResponse>(endpoint, params);
    }
  );

  const updateReview = async (params: UpdateReviewParams): Promise<UpdateReviewResponse> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    updateReview,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useDeleteReview = () => {
  const deleteAPI = UseDeleteAPI();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<DeleteReviewResponse, Error, string, DeleteReviewParams>(
    API_ENDPOINTS.DELETE_REVIEW,
    async (url: string, { arg }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return deleteAPI<DeleteReviewResponse>(endpoint);
    }
  );

  const deleteReview = async (params: DeleteReviewParams): Promise<DeleteReviewResponse> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    deleteReview,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
