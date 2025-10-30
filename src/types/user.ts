import { ROLES } from '@/utils/constants';

import { Pagination, ResponseBacSiOi } from './utils';

export type Role = (typeof ROLES)[keyof typeof ROLES];

export interface LoginParams {
  phone: string;
  password: string;
  device_id?: string;
  role: Role;
}

export interface RegisterParams {
  phone: string;
  password: string;
  full_name?: string;
  device_id?: string;
}

export interface RegisterPharmacyParams extends RegisterParams {
  pharmacy_name: string;
  pharmacy_representative: string;
}

export interface LoginDataResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  jti: string;
}

export type User = {
  account_id: number;
  device_id: string;
  exp: number;
  iat: number;
  jti: string;
  role: Role;
};

// Profile types for different roles
export interface DoctorProfile {
  id: number;
  avatar?: string;
  role: Extract<Role, 'doctor'>;
  full_name: string;
  phone: string;
  address: string;
  specialty_id: number;
  specialty: string;
  years_of_exp: number;
  is_verified: boolean;
  certificate: string[];
  other_certificate: string[];
  created_at: string;
  updated_at: string;
  hospital: string;
  location: string;
  time: number;
  fee: number;
  rating: number;
  reviews: number;
  distance: string;
}

export interface PharmacyProfile {
  id: number;
  role: Extract<Role, 'pharmacy'>;
  pharmacy_name: string;
  pharmacy_representative: string;
  phone: string;
  address: string;
  business_license: string[];
  cert_of_eligibility_pharmacy: string[];
  cert_drug_distribution: string[];
  cert_good_medicine: string[];
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface PatientProfile {
  id: number;
  role: Extract<Role, 'patient'>;
  full_name: string;
  phone: string;
  address: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export type Profile = DoctorProfile | PharmacyProfile | PatientProfile;

export interface UpdateDoctorProfileParams {
  specialty_id: number;
  years_of_exp: number;
  certificate: string[];
  other_certificate: string[];
}

export interface UpdatePharmacyProfileParams {
  business_license: string[];
  cert_of_eligibility_pharmacy: string[];
  cert_drug_distribution: string[];
  cert_good_medicine: string[];
}

export interface Slot {
  slot_id: number;
  time_range: string; // e.g. "07:00-08:00"
  booked_count: number;
  total_capacity: number;
  available: boolean;
}

export type ScheduleType = 'online' | 'offline' | string;

export interface Schedule {
  slots: Slot[];
  date: string;
  type: ScheduleType;
}

export type UserResponse = ResponseBacSiOi<Profile>;
export type LoginResponse = ResponseBacSiOi<LoginDataResponse>;
export type DoctorProfileUpdateResponse = ResponseBacSiOi<DoctorProfile>;
export type PharmacyProfileUpdateResponse = ResponseBacSiOi<PharmacyProfile>;
export type ListDoctorsResponse = ResponseBacSiOi<{ pagination: Pagination; result: DoctorProfile[] }>;
export type DoctorAvailableSlotsResponse = ResponseBacSiOi<Schedule>;
