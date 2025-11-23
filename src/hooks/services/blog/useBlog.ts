import useSWR from 'swr';
import { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

import { UseDeleteAPI, UseGetAPI, UsePostJSON, UsePutJSON } from '@/hooks/api';
import { Blog, BlogListResponse, BlogResponse, CreateBlogParams, UpdateBlogParams } from '@/types/article';

import { API_ENDPOINTS } from '../constants';

export interface UseBlogsOptions {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  status?: string;
}

const buildQuery = (params: UseBlogsOptions): string => {
  const queryParams = new URLSearchParams();
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.limit) queryParams.append('limit', params.limit.toString());
  if (params.search) queryParams.append('search', params.search);
  if (params.category) queryParams.append('category', params.category);
  if (params.status) queryParams.append('status', params.status);

  const queryString = queryParams.toString();
  return queryString ? `?${queryString}` : '';
};

/**
 * Hook to fetch list of blogs
 */
export const useBlogs = (options: UseBlogsOptions = {}) => {
  const getAPI = UseGetAPI();
  const queryString = buildQuery(options);
  const endpoint = `${API_ENDPOINTS.BLOGS}${queryString}`;

  const { data, error, isLoading, mutate } = useSWR<BlogListResponse>(endpoint, getAPI, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false
  });

  return {
    blogs: data?.data?.result || [],
    pagination: data?.data,
    isLoading,
    error: error || null,
    refetch: mutate
  };
};

/**
 * Hook to fetch a single blog by ID
 */
export const useBlog = (id: number | null | undefined) => {
  const getAPI = UseGetAPI();

  const endpoint = id ? API_ENDPOINTS.BLOG_BY_ID.replace(':id', id.toString()) : null;

  const { data, error, isLoading, mutate } = useSWR<BlogResponse>(
    endpoint,
    endpoint ? () => getAPI<BlogResponse>(endpoint) : null,
    {
      revalidateOnFocus: false
    }
  );

  return {
    blog: data?.data,
    isLoading,
    error: error || null,
    refetch: mutate
  };
};

/**
 * Hook to create a new blog
 */
export const useCreateBlog = () => {
  const postJSON = UsePostJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<BlogResponse, Error, string, CreateBlogParams>(
    API_ENDPOINTS.CREATE_BLOG,
    async (url: string, { arg }: { arg: CreateBlogParams }) => {
      return postJSON<BlogResponse>(url, arg);
    }
  );

  const createBlog = async (params: CreateBlogParams): Promise<BlogResponse> => {
    const res = await originalTrigger(params);

    // Refetch blogs list after creating
    await mutate(API_ENDPOINTS.BLOGS);

    return res;
  };

  return {
    createBlog,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

/**
 * Hook to update a blog
 */
export const useUpdateBlog = () => {
  const putJSON = UsePutJSON();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<BlogResponse, Error, string, UpdateBlogParams>(
    API_ENDPOINTS.UPDATE_BLOG,
    async (url: string, { arg }: { arg: UpdateBlogParams }) => {
      const endpoint = url.replace(':id', arg.id.toString());
      const { id, ...params } = arg;
      return putJSON<BlogResponse>(endpoint, params);
    }
  );

  const updateBlog = async (params: UpdateBlogParams): Promise<BlogResponse> => {
    const res = await originalTrigger(params);

    // Refetch blog detail and list after updating
    const blogEndpoint = API_ENDPOINTS.BLOG_BY_ID.replace(':id', params.id.toString());
    await mutate(blogEndpoint);
    await mutate(API_ENDPOINTS.BLOGS);

    return res;
  };

  return {
    updateBlog,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};

/**
 * Hook to delete a blog
 */
export const useDeleteBlog = () => {
  const deleteAPI = UseDeleteAPI();

  const {
    trigger: originalTrigger,
    isMutating,
    error
  } = useSWRMutation<{ message: string }, Error, string, number>(
    API_ENDPOINTS.DELETE_BLOG,
    async (url: string, { arg }: { arg: number }) => {
      const endpoint = url.replace(':id', arg.toString());
      return deleteAPI<{ message: string }>(endpoint);
    }
  );

  const deleteBlog = async (id: number): Promise<{ message: string }> => {
    const res = await originalTrigger(id);

    // Refetch blogs list after deleting
    await mutate(API_ENDPOINTS.BLOGS);

    return res;
  };

  return {
    deleteBlog,
    isLoading: isMutating,
    error: error || null,
    isMutating
  };
};
