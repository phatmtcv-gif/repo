export interface ResponseVie<T> {
  code: string;
  data: T;
  description: string;
  status: number;
}

export interface Pagination {
  page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
}
