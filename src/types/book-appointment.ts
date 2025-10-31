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
