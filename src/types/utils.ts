import { MODAL_TYPES } from '@/utils/constants';

export interface ResponseBacSiOi<T> {
  message?: string;
  reason?: string;
  data?: T;
  metadata?: null;
}

export interface Pagination {
  page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
}

export type ModalType = keyof typeof MODAL_TYPES | null;

// Re-export upload types
export * from './upload';
