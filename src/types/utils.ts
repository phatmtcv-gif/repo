import { MODAL_TYPES } from '@/utils/constants';

export interface ResponseBacSiOi<T> {
  message?: string;
  reason?: string;
  data?: T;
  metadata?: null;
}

export interface Pagination {
  page: number;
  size: number;
  total: number;
}

export type ModalType = keyof typeof MODAL_TYPES | null;

export * from './upload';
