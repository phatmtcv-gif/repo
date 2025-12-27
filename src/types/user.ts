import { AppointmentTypes, ROLES } from '@/utils/constants';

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

export interface SendOTPParams {
  phone: string;
  role: Role;
}

export interface VerifyOTPParams {
  otp: string;
  phone: string;
  role: Role;
}

export interface ResetPasswordParams {
  new_password: string;
  reset_token?: string;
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
  full_name?: string;
  image?: string;
  phone: string;
  address: string;
  address_clinic: string;
  specialty_id: number;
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
  clinic_id: number;
  specialty_name: string;
  price?: number;
  birthday: string;
  email: string;
  gender: 'male' | 'female';
  address_hospital: string;
  education?: IProfileEducation[];
  specialty?: [
    {
      specialty_id?: number;
      specialty_name?: string;
      years_of_exp?: number;
    }
  ];
}

export interface PharmacyProfile {
  id?: number;
  avatar?: string;
  role?: Extract<Role, 'pharmacy'>;
  pharmacy_name?: string;
  pharmacy_representative?: string;
  phone?: string;
  address?: string;
  business_license?: string[];
  cert_of_eligibility_pharmacy?: string[];
  cert_drug_distribution?: string[];
  cert_good_medicine?: string[];
  is_verified?: boolean;
  created_at?: string;
  updated_at?: string;
  birthday?: string;
  email?: string;
  gender?: 'male' | 'female';
  distance?: string;
  lat?: number;
  lng?: number;
  is_activated?: boolean;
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
  birthday: string;
  email: string;
  gender: 'male' | 'female';
  avatar?: string;
  address_code?: AddressCode;
  occupation?: string;
  marital_status?: 'single' | 'married';
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
}

export type Profile = DoctorProfile | PharmacyProfile | PatientProfile;

export interface IProfileEducation {
  title?: string;
  description?: string;
  time?: string; //example: 2005 - 2011
}
export interface UpdateDoctorProfileParams {
  specialty?: { specialty_id: number; specialty_name: string; years_of_exp: number }[];
  certificate: string[];
  other_certificate: string[];
  address?: string;
  address_hospital?: string;
  avatar?: string;
  birthday?: string;
  email?: string;
  full_name?: string;
  gender?: 'male' | 'female';
  hospital?: string;
  education: IProfileEducation[];
}

export interface AddressCode {
  province_code?: number;
  district_code?: number;
  ward_code?: number;
  street_info?: string;
}

export interface UpdatePatientProfileParams {
  address?: string;
  birthday?: string;
  email?: string;
  full_name?: string;
  gender?: 'male' | 'female';
  avatar?: string;
  address_code?: {
    district_code?: number;
    province_code?: number;
    street_info?: string;
    ward_code?: number;
  };
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  marital_status?: 'single' | 'married' | null;
  occupation?: string;
}

export interface UpdatePharmacyProfileParams {
  business_license: string[];
  cert_of_eligibility_pharmacy: string[];
  cert_drug_distribution: string[];
  cert_good_medicine: string[];
  address?: string;
  address_hospital?: string;
  avatar?: string;
  birthday?: string;
  email?: string;
  full_name?: string;
  gender?: 'male' | 'female';
  pharmacy_name?: string;
  pharmacy_representative?: string;
}

export interface TieuSuBenhAn {
  ghi_chu: string;
  tai_lieu: string[];
  ten_benh: string;
  ten_tieu_su_benh_an: string;
}

export interface PatientMedicalRecord {
  ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong?: string;
  ban_co_hay_bi_dau_dau_khong?: string;
  ban_co_hay_mac_benh_tieu_hoa_khong?: string;
  ban_co_mac_benh_ho_hap_khong?: string;
  can_nang?: number;
  chieu_cao?: number;
  huyet_ap_cao_nhat?: number;
  huyet_ap_thap_nhat?: number;
  nhom_mau?: string;
  tieu_su_benh_an?: TieuSuBenhAn[];
}

export interface UpdatePatientMedicalRecordParams {
  ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong?: string;
  ban_co_hay_bi_dau_dau_khong?: string;
  ban_co_hay_mac_benh_tieu_hoa_khong?: string;
  ban_co_mac_benh_ho_hap_khong?: string;
  can_nang?: number;
  chieu_cao?: number;
  huyet_ap_cao_nhat?: number;
  huyet_ap_thap_nhat?: number;
  nhom_mau?: string;
  tieu_su_benh_an?: TieuSuBenhAn[];
}

export interface Slot {
  end_min: number;
  is_available: boolean;
  start_min: number;
}

export type ScheduleType = (typeof AppointmentTypes)[keyof typeof AppointmentTypes];

export interface ListPharmaciesParams {
  page?: number;
  limit?: number;
  patient_lat?: string;
  patient_lng?: string;
  patient_address?: string;
  radius?: string;
}

export type UserResponse = ResponseBacSiOi<Profile>;
export type LoginResponse = ResponseBacSiOi<LoginDataResponse>;
export type DoctorProfileUpdateResponse = ResponseBacSiOi<DoctorProfile>;
export type PharmacyProfileUpdateResponse = ResponseBacSiOi<PharmacyProfile>;
export type PatientProfileUpdateResponse = ResponseBacSiOi<PatientProfile>;
export type ListDoctorsResponse = ResponseBacSiOi<{ pagination: Pagination; result: DoctorProfile[] }>;
export type DoctorAvailableSlotsResponse = ResponseBacSiOi<Slot[]>;
export type ListPharmaciesResponse = ResponseBacSiOi<{ pagination: Pagination; result: PharmacyProfile[] }>;
export type VerifyOTPResponse = ResponseBacSiOi<{ reset_token: string; expires_in: number }>;
export type PatientMedicalRecordResponse = ResponseBacSiOi<PatientMedicalRecord>;
