import { ResponseBacSiOi } from './utils';

export type Role = 'patient' | 'doctor' | 'pharmacy';

export const ROLES = {
  PATIENT: 'patient' as const,
  DOCTOR: 'doctor' as const,
  PHARMACY: 'pharmacy' as const
} as const;

export interface LoginParams {
  phone: string;
  password: string;
  device_id?: string;
}

export interface RegisterParams {
  phone: string;
  password: string;
  full_name: string;
  device_id?: string;
}

export interface RegisterDoctorParams {
  phone: string;
  password: string;
  full_name: string;
  device_id?: string;
}

export interface RegisterPharmacyParams {
  phone: string;
  password: string;
  pharmacy_name: string;
  pharmacy_representative: string;
  device_id?: string;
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
  role: Extract<Role, 'doctor'>;
  full_name: string;
  phone: string;
  address: string;
  specialty: string;
  years_of_exp: number;
  is_verified: boolean;
  certificate: string[];
  other_certificate: string[];
  created_at: string;
  updated_at: string;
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
  specialty: string;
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

export interface DoctorProfileResponse {
  message?: string;
  reason?: string;
  data?: Record<string, unknown>;
  metadata?: null;
}

export interface PharmacyProfileResponse {
  message?: string;
  reason?: string;
  data?: Record<string, unknown>;
  metadata?: null;
}

export type UserResponse = ResponseBacSiOi<Profile>;
export type LoginResponse = ResponseBacSiOi<LoginDataResponse>;
export type DoctorProfileUpdateResponse = ResponseBacSiOi<DoctorProfileResponse>;
export type PharmacyProfileUpdateResponse = ResponseBacSiOi<PharmacyProfileResponse>;
