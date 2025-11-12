// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/v1/auth/login',
  REFRESH_TOKEN: '/api/v1/auth/refresh',
  // Profile
  PROFILE: '/api/v1/profile',
  // Upload
  UPLOAD_SIGN: '/api/v1/upload/sign',
  // Registration
  REGISTER_PATIENT: '/api/v1/patient/register',
  REGISTER_DOCTOR: '/api/v1/doctor/register',
  REGISTER_PHARMACY: '/api/v1/pharmacy/register',
  // Profile Update
  DOCTOR_PROFILE: '/api/v1/doctor/profile',
  PHARMACY_PROFILE: '/api/v1/pharmacy/profile',
  PATIENT_PROFILE: '/api/v1/patient/profile',
  // Doctors
  DOCTORS: '/api/v1/doctors',
  DOCTORS_SCHEDULE: '/api/v1/doctors/:id/schedule',
  UPDATE_DOCTOR_SCHEDULE: '/api/v1/doctor/schedule',
  CREATE_PRESCRIPTION: '/api/v1/prescriptions',
  // Specialties
  SPECIALTIES: '/api/v1/config/specialties',
  LIST_DOCTORS: '/api/v1/doctors',
  DOCTOR_AVAILABLE_SLOTS: '/api/v1/doctors/:id/slots',
  DOCTOR_BY_ID: '/api/v1/doctors/:id',
  BOOK_APPOINTMENT: '/api/v1/appointments',
  LIST_APPOINTMENTS: '/api/v1/appointments',
  UPDATE_APPOINTMENT: '/api/v1/appointments/:id',
  APPOINTMENT_COUNT: '/api/v1/appointments/count',
  // Prescriptions
  LIST_PRESCRIPTIONS: '/api/v1/prescriptions',
  PRESCRIPTION_BY_ID: '/api/v1/prescriptions/:id',
  UPDATE_PHARMACY_PRESCRIPTION: '/api/v1/pharmacy/prescriptions/:id',
  UPDATE_PRESCRIPTION_STATUS: '/api/v1/prescriptions/:id/status',
  PRESCRIPTION_COUNT: '/api/v1/prescriptions/count',
  // Reviews
  REVIEW: '/api/v1/reviews',
  GET_DOCTOR_REVIEWS: '/api/v1/doctors/:id/reviews',
  UPDATE_REVIEW: '/api/v1/reviews/:id',
  DELETE_REVIEW: '/api/v1/reviews/:id',
  // Pharmacy
  PHARMACIES: '/api/v1/pharmacies',
  ASSIGN_PRESCRIPTION_TO_PHARMACY: '/api/v1/prescriptions/:id/pharmacy'
} as const;
