import { Role } from './user';
import { Pagination, ResponseBacSiOi } from './utils';

export type CheckMyReviewParams = {
  doctor_id: number;
  page?: number;
  limit?: number;
  appointment_id?: number;
  role?: Role;
};

export type Review = {
  id: number;
  patient_name: string;
  content: string;
  rating: number;
  is_anonymous: boolean;
  created_at: string;
  updated_at: string;
};

export type CheckMyReviewResponse = ResponseBacSiOi<{
  my_review: Review & { appointment_id: number };
  is_can_review: boolean;
  is_can_edit_review: boolean;
  appointment_id: number;
}>;

export type ListReviewsParams = {
  doctor_id: number;
  page?: number;
  limit?: number;
};

export type ListReviewsResponse = ResponseBacSiOi<{ results: Review[]; pagination: Pagination }>;

export type CreateReviewParams = {
  appointment_id: number;
  content: string;
  is_anonymous: boolean;
  rating: number;
};

export type CreateReviewResponse = ResponseBacSiOi<Review & { appointment_id: number }>;

export type UpdateReviewParams = {
  id: number;
  content: string;
  rating: number;
  is_anonymous: boolean;
};

export type UpdateReviewResponse = ResponseBacSiOi<Review & { appointment_id: number }>;

export type DeleteReviewParams = {
  id: number;
};

export type DeleteReviewResponse = ResponseBacSiOi<null>;
