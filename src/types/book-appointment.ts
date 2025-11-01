import { ScheduleType } from './user';
import { ResponseBacSiOi } from './utils';

export interface BookAppointmentParams {
  appointment_type: ScheduleType;
  booking_day: string;
  clinic_id: number;
  doctor_id: number;
  end_time: number;
  notes: string;
  start_time: number;
  fee: number;
}

export interface AppointmentResponse {
  appointment_type: ScheduleType;
  booking_day: string;
  clinic_id: number;
  created_at: string;
  doctor_id: number;
  end_time: number;
  id: number;
  link_online: string;
  notes: string;
  price: number;
  start_time: number;
  status: string;
  updated_at: string;
}

export type BookAppointmentResponse = ResponseBacSiOi<AppointmentResponse>;
