import { PrescriptionStatusType } from './prescription';
import { ScheduleType } from './user';
import { ResponseBacSiOi } from './utils';

/**
 * Appointment status values
 */
export enum AppointmentStatus {
  NEW = 'new',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  DONE = 'done',
  ONLINE = 'online',
  CLINIC = 'clinic',
  COMPLETED = 'completed'
}

/**
 * Appointment mode/visit type values
 */
export enum AppointmentMode {
  ONLINE = 'online',
  OFFLINE = 'offline'
}

export type AppointmentStatusType = AppointmentStatus | string;
export type AppointmentModeType = AppointmentMode | string;

export interface BookAppointmentParams {
  appointment_type: ScheduleType;
  booking_day: string;
  clinic_id: number;
  doctor_id: number;
  end_time: number;
  notes: string;
  start_time: number;
  fee: number;
  specialty_id?: number;
  specialty_sub_id?: number;
}

export interface AppointmentResponse {
  appointment_type: ScheduleType;
  booking_day: string;
  clinic_id: number;
  created_at: string;
  doctor_id: number;
  end_time: number;
  id: number;
  initial_description?: string;
  link_online: string;
  notes: string;
  price: number;
  specialty_id?: number;
  specialty_name?: string;
  specialty_sub_id?: number;
  specialty_sub_name?: string;
  start_time: number;
  status: string;
  updated_at: string;
  patient_name: string;
  patient_avatar: string;
  reason_reject?: string;
  phone?: string;
  patient_id?: number;
  // Optional fields for doctor info (if API returns them)
  doctor_name?: string;
  doctor_avatar?: string;
  doctor_title?: string;
  // Optional field to determine who rejected the appointment
  reject_by?: 'doctor' | 'patient';
  // Optional field for clinic address
  clinic_address?: string;
}

type Slot = {
  start_min: number;
  end_min: number;
};

type SlotsByDay = {
  monday: Slot[];
  tuesday: Slot[];
  wednesday: Slot[];
  thursday: Slot[];
  friday: Slot[];
  saturday: Slot[];
  sunday: Slot[];
};

export type ScheduleSetting = {
  clinic_id: number;
  doctor_id: number;
  name: string;
  address: string;
  days_of_week: number[]; // 0 = Sunday, 1 = Monday, etc.
  slots_by_day: SlotsByDay;
  appointment_type: 'online' | 'offline' | string; // extend if needed
  price: number;
};

export interface AppointmentsListData {
  pagination: {
    page: number;
    size: number;
    total: number;
  };
  result: AppointmentResponse[];
}

export interface UpdateAppointmentParams {
  status: string;
  reason_reject?: string;
}

export interface UpdateAppointmentRequest {
  id: number;
  params: UpdateAppointmentParams;
}

export interface AppointmentCountData {
  approved: number;
  online: number;
  onsite: number;
  rejected: number;
  completed?: number;
  pending?: number;
  new?: number; // Pending appointments (status = 'new')
}

export interface Prescription {
  id: number;
  pharmacy_id: number | null;
  status: 'new' | 'processing' | 'completed' | string;
  notes: string;
  diagnosis: string;
  items: PrescriptionItem[];
  total_price: number;
  created_at: string;
  updated_at: string;
  patient: Patient;
  doctor: Doctor;
  appointment: Appointment;
}

export interface PrescriptionItem {
  drug_id?: string;
  drug_name?: string;
  dosage?: string;
  quantity?: number;
  unit?: string;
  price?: number;
  subtotal?: number;
  notes?: string;
}

export interface Patient {
  id: number;
  full_name: string;
  phone: string;
  gender: 'male' | 'female' | 'other' | string;
}

export interface Doctor {
  id: number;
  full_name: string;
  avatar: string;
}

export interface Appointment {
  id: number;
}

export interface PrescriptionParams {
  appointment_id?: number;
  diagnosis: string;
  items: PrescriptionItem[];
  notes: string;
}

export interface CreatePrescriptionTypeResponse {
  id: number;
  pharmacy_id: number | null;
  status: PrescriptionStatusType;
  notes: string;
  diagnosis: string;
  items: PrescriptionItem[];
  total_price: 0;
  created_at: string;
  updated_at: string;
  patient: {
    id: 1003;
    full_name: 'Dang Ngoc Quang';
    phone: string;
    gender: 'male';
    avatar: '';
    address: '50 Dương quảng hàm';
    place_details: {
      province: 'Thành phố Hồ Chí Minh';
    };
  };
  doctor: {
    id: 2013;
    full_name: 'Quang';
    avatar: 'https://bacsioi-dev.s3.sgp.io.cloud.ovh.net/1762509107_cropped-BacSiOi-FavICon-32x32.png';
    specialty: 'Nội tổng quát';
  };
  appointment: {
    id: 198;
  };
}

export type BookAppointmentResponse = ResponseBacSiOi<AppointmentResponse>;
export type BookAppointmentScheduleResponse = ResponseBacSiOi<ScheduleSetting>;
export type AppointmentsListResponse = ResponseBacSiOi<AppointmentsListData>;
export type UpdateAppointmentResponse = ResponseBacSiOi<AppointmentResponse>;
export type AppointmentCountResponse = ResponseBacSiOi<AppointmentCountData>;
export type CreatePrescriptionResponse = ResponseBacSiOi<CreatePrescriptionTypeResponse>;
