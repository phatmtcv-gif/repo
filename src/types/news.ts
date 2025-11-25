import { Pagination, ResponseBacSiOi } from './utils';

export interface NewsCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface NewsAuthor {
  id: number;
  full_name: string;
  role: string;
}

export interface News {
  id: number;
  title: string;
  content: string;
  slug: string;
  thumbnail_image: string;
  short_description: string;
  tags: string[];
  category: NewsCategory;
  author: NewsAuthor;
  is_approved: boolean;
  visibility: boolean;
  status: 'published' | 'draft' | string;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface ListNewsParams {
  page?: number;
  limit?: number;
  author_id?: number;
  category_id?: number;
  status?: 'published' | 'draft' | string;
  visibility?: boolean;
  is_approved?: boolean;
  search_keyword?: string;
  tags?: string;
}

export type ListNewsResponse = ResponseBacSiOi<{
  result: News[];
  pagination: Pagination;
}>;

export interface CreateNewsParams {
  category_id?: number;
  content: string;
  short_description: string;
  slug: string;
  status: 'draft' | 'published' | string;
  tags: string[];
  thumbnail_image: string;
  title: string;
  visibility: boolean;
}

export type CreateNewsResponse = ResponseBacSiOi<News>;

// Article type for display purposes (simplified News)
export interface Article {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  href: string;
  category?: string;
}
