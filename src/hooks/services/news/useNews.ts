import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';

import { UseDeleteAPI, UseGetAPI, UsePostJSON, UsePutJSON } from '@/hooks/api';
import { CreateNewsParams, CreateNewsResponse, ListNewsParams, ListNewsResponse, News } from '@/types/news';
import { ResponseBacSiOi } from '@/types/utils';
import { buildQuery } from '@/utils';

import { API_ENDPOINTS } from '../constants';

export const useGetListNews = (params: ListNewsParams) => {
  const paramsBuilt = buildQuery({ ...params });
  const {
    data,
    error,
    isLoading,
    mutate: mutateListNews
  } = useSWR<ListNewsResponse>(`${API_ENDPOINTS.NEWS}${paramsBuilt}`, UseGetAPI(), {
    revalidateOnFocus: false
  });

  const refetchListNews = async () => {
    await mutateListNews();
  };

  return {
    data,
    error,
    isLoading,
    refetchListNews
  };
};

export const useCreateNews = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<CreateNewsResponse, Error, string, CreateNewsParams>(
    API_ENDPOINTS.NEWS,
    async (url: string, { arg }) => {
      return postJSON<CreateNewsResponse>(url, arg);
    }
  );

  const createNews = async (params: CreateNewsParams): Promise<CreateNewsResponse> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    createNews,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useGetNewsBySlug = (slug: string) => {
  const {
    data,
    error,
    isLoading,
    mutate: mutateNewsBySlug
  } = useSWR<ResponseBacSiOi<News>>(slug ? API_ENDPOINTS.NEWS_SLUG.replace(':slug', slug) : null, UseGetAPI(), {
    revalidateOnFocus: false
  });

  const refetchNewsBySlug = async () => {
    await mutateNewsBySlug();
  };

  return {
    data,
    error,
    isLoading,
    refetchNewsBySlug
  };
};

export const useGetNewsById = (id: number) => {
  const {
    data,
    error,
    isLoading,
    mutate: mutateNewsById
  } = useSWR<ResponseBacSiOi<News>>(id ? API_ENDPOINTS.NEWS_BY_ID.replace(':id', id.toString()) : null, UseGetAPI(), {
    revalidateOnFocus: false
  });

  const refetchNewsById = async () => {
    await mutateNewsById();
  };

  return {
    data,
    error,
    isLoading,
    refetchNewsById
  };
};

export const useDeleteNews = () => {
  const deleteAPI = UseDeleteAPI();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<ResponseBacSiOi<null>, Error, string, { id: number }>(
    API_ENDPOINTS.NEWS_BY_ID,
    async (url: string, { arg }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return deleteAPI<ResponseBacSiOi<null>>(endpoint);
    }
  );

  const deleteNews = async (params: { id: number }): Promise<ResponseBacSiOi<null>> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    deleteNews,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useArchiveNews = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<ResponseBacSiOi<News>, Error, string, { id: number }>(
    API_ENDPOINTS.NEWS_ARCHIVE,
    async (url: string, { arg }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return putJSON<ResponseBacSiOi<News>>(endpoint, arg);
    }
  );

  const archiveNews = async (params: { id: number }): Promise<ResponseBacSiOi<News>> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    archiveNews,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const usePublishNews = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<ResponseBacSiOi<News>, Error, string, { id: number }>(
    API_ENDPOINTS.NEWS_PUBLISH,
    async (url: string, { arg }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return putJSON<ResponseBacSiOi<News>>(endpoint, arg);
    }
  );

  const publishNews = async (params: { id: number }): Promise<ResponseBacSiOi<News>> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    publishNews,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useUpdateNewsStatus = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<ResponseBacSiOi<News>, Error, string, { id: number; status: string }>(
    API_ENDPOINTS.NEWS_STATUS,
    async (url: string, { arg }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return putJSON<ResponseBacSiOi<News>>(endpoint, { status: arg.status });
    }
  );

  const updateNewsStatus = async (params: { id: number; status: string }): Promise<ResponseBacSiOi<News>> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    updateNewsStatus,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

export const useUpdateNews = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<ResponseBacSiOi<News>, Error, string, { id: number; params: CreateNewsParams }>(
    API_ENDPOINTS.NEWS_BY_ID,
    async (url: string, { arg }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      return putJSON<ResponseBacSiOi<News>>(endpoint, arg.params);
    }
  );

  const updateNews = async (params: { id: number; params: CreateNewsParams }): Promise<ResponseBacSiOi<News>> => {
    const res = await originalTrigger(params);

    return res;
  };

  return {
    updateNews,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
