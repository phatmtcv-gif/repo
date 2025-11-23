export interface Article {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  href: string;
  category?: string;
  publishedAt?: string; // ISO
}

export interface Blog {
  id: number;
  title: string;
  content: string;
  excerpt?: string;
  image_url?: string;
  category?: string;
  published_at?: string;
  created_at?: string;
  updated_at?: string;
  author_id?: number;
  status?: 'draft' | 'published';
}

export interface BlogListResponse {
  data: {
    result: Blog[];
    total: number;
    page: number;
    limit: number;
  };
  message: string;
}

export interface BlogResponse {
  data: Blog;
  message: string;
}

export interface CreateBlogParams {
  title: string;
  content: string;
  excerpt?: string;
  image_url?: string;
  category?: string;
  status?: 'draft' | 'published';
}

export interface UpdateBlogParams extends CreateBlogParams {
  id: number;
}
