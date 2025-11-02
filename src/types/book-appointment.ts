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

export type BookAppointmentResponse = ResponseBacSiOi<AppointmentResponse>;
export type BookAppointmentScheduleResponse = ResponseBacSiOi<ScheduleSetting>;
