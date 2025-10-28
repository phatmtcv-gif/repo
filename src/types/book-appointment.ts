import { ScheduleType } from './user';
import { ResponseBacSiOi } from './utils';

export interface BookAppointmentParams {
  doctor_id: number;
  appointment_date: string;
  appointment_time_slot_id: number;
  consultation_type: ScheduleType;
  patient_message?: string;
}

export interface AppointmentResponse {
  appointment_id: string;
  doctor_id: number;
  appointment_date: string;
  time_slot_id: number;
  time_range: string;
  consultation_type: ScheduleType;
  status: 'booked' | 'completed' | 'canceled' | 'confirmed';
  patient_message: string;
}

export type BookAppointmentResponse = ResponseBacSiOi<AppointmentResponse>;
