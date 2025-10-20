import { MODAL_TYPES } from '@/utils/constants';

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

export type ModalType = keyof typeof MODAL_TYPES | null;
