import { ResponseBacSiOi } from './utils';

/**
 * Prescription status values
 */
export enum PrescriptionStatus {
  NEW = 'new',
  ASSIGNED = 'assigned',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed'
}

export type PrescriptionStatusType = PrescriptionStatus | string;

export interface PrescriptionItem {
  drug_id?: string;
  dosage: string;
  drug_name: string;
  notes: string;
  price: number;
  quantity: number;
  subtotal: number;
  unit: string;
}

export interface PrescriptionPatient {
  id: number;
  full_name: string;
  phone: string;
  gender: string;
  address?: string;
  avatar?: string;
}

export interface PrescriptionDoctor {
  id: number;
  full_name: string;
  avatar: string;
  specialty?: string;
  specialty_name?: string;
  specialty_id?: number;
  specialty_sub_name?: string;
  specialty_sub_id?: number;
  specialty_list?: {
    specialty_id: number;
    specialty_name: string;
    years_of_exp: number;
  }[];
}

export interface PrescriptionAppointment {
  id: number;
}

export interface PrescriptionResponse {
  id: number;
  pharmacy_id: number;
  status: string;
  notes: string;
  diagnosis: string;
  items: PrescriptionItem[];
  total_price: number;
  created_at: string;
  updated_at: string;
  patient: PrescriptionPatient;
  doctor: PrescriptionDoctor;
  appointment: PrescriptionAppointment;
  pharmacy_name?: string;
}

export interface PrescriptionsListData {
  pagination: {
    page: number;
    size: number;
    total: number;
  };
  prescriptions: PrescriptionResponse[];
}

export type PrescriptionsListResponse = ResponseBacSiOi<PrescriptionsListData>;
export type PrescriptionDetailResponse = ResponseBacSiOi<PrescriptionResponse>;

export interface UpdatePrescriptionItem {
  index: number;
  price: number;
  drug_id?: string;
}

export interface UpdatePrescriptionParams {
  diagnosis?: string;
  items?: UpdatePrescriptionItem[];
  notes?: string;
  status?: string;
}

export type UpdatePrescriptionResponse = ResponseBacSiOi<PrescriptionResponse>;

export interface UpdatePrescriptionStatusParams {
  action: 'cancel' | 'confirm' | 'complete';
  reason?: string;
}

export type UpdatePrescriptionStatusResponse = ResponseBacSiOi<PrescriptionResponse>;

export interface UpdateDrugPriceItem {
  drug_id: string;
  price: number;
}

export interface UpdateDrugPricesParams {
  items: UpdateDrugPriceItem[];
}

export type UpdateDrugPricesResponse = ResponseBacSiOi<PrescriptionResponse>;

export interface PrescriptionCountData {
  total: number;
  preparing: number;
  completed: number;
  cancelled?: number;
}

export type PrescriptionCountResponse = ResponseBacSiOi<PrescriptionCountData>;
