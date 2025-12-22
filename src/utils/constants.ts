import { Role } from '@/types/user';

//Auth
export const STORAGE_TOKEN = 'access_token';
export const STORAGE_REFRESH_TOKEN = 'refresh_token';
export const STORAGE_TOKEN_EXPIRY = 'access_token_expiry';
export const STORAGE_REMEMBER_ME = 'remember_me_data';
export const STORAGE_FORGOT_PASSWORD_ROLE = 'forgot_password_role';
export const STORAGE_IS_APPROVED = 'is_approved';
export const STORAGE_APPROVAL_MODAL_SHOWN = 'approval_modal_shown';

//API
export const BASE_API_URL = import.meta.env.VITE_BASE_API_URL;
export const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
export const FIREBASE_CONFIG = import.meta.env.VITE_FIREBASE_CONFIG;
export const FIREBASE_APP_VAPID_KEY = import.meta.env.VITE_FIREBASE_APP_VAPID_KEY;

//S3 Configuration
export const S3_PUBLIC_BASE_URL = import.meta.env.VITE_S3_PUBLIC_BASE_URL;

//Language
export const LANG_CODES = {
  en: 'en',
  vi: 'vi'
};
export const LANGUAGES = [
  { name: 'English', code: LANG_CODES.en },
  { name: 'VietNam', code: LANG_CODES.vi }
];
export const DEFAULT_LANG = LANG_CODES.vi;

//Format
export const DATE_TIME_FORMAT = 'DD/MM/YYYY hh:mm:ss';
export const DATE_TIME_FORMAT_DAYS = 'DD/MM/YYYY (ddd) HH:mm';
export const DATE_FORMAT = 'DD/MM/YYYY';
export const TIME_FORMAT = 'HH:mm';
export const DATE_TIME_SECOND_FORMAT = 'DD/MM/YYYY HH:mm:ss';

//Modal
export const MODAL_TYPES = {
  REGISTER_MODAL: 'REGISTER_MODAL',
  REGISTER_SUCCESS_MODAL: 'REGISTER_SUCCESS_MODAL',
  LOGIN_MODAL: 'LOGIN_MODAL',
  MAKE_APPOINTMENT_MODAL: 'MAKE_APPOINTMENT_MODAL',
  PATIENT_ONBOARDING_MODAL: 'PATIENT_ONBOARDING_MODAL',
  PHARMACY_ONBOARDING_MODAL: 'PHARMACY_ONBOARDING_MODAL',
  DOCTOR_ONBOARDING_MODAL: 'DOCTOR_ONBOARDING_MODAL',
  DOCTOR_ONBOARDING_SUCCESS_MODAL: 'DOCTOR_ONBOARDING_SUCCESS_MODAL',
  PHARMACY_ONBOARDING_SUCCESS_MODAL: 'PHARMACY_ONBOARDING_SUCCESS_MODAL',
  PENDING_APPROVAL_MODAL: 'PENDING_APPROVAL_MODAL',
  APPROVED_APPROVAL_MODAL: 'APPROVED_APPROVAL_MODAL',
  APPOINTMENT_MODAL: 'APPOINTMENT_MODAL',
  DOCTOR_CREATE_PRESCRIPTION_MODAL: 'DOCTOR_CREATE_PRESCRIPTION_MODAL',
  CONFIRM_APPOINTMENT_MODAL: 'CONFIRM_APPOINTMENT_MODAL',
  REJECT_APPOINTMENT_MODAL: 'REJECT_APPOINTMENT_MODAL',
  CONFIRM_DONE_APPOINTMENT_MODAL: 'CONFIRM_DONE_APPOINTMENT_MODAL',
  // Forgot password
  ENTER_VERIFICATION_CODE_MODAL: 'ENTER_VERIFICATION_CODE_MODAL',
  RESET_PASSWORD_MODAL: 'RESET_PASSWORD_MODAL',
  SET_PASSWORD_MODAL: 'SET_PASSWORD_MODAL',
  UPDATED_PASSWORD_SUCCESS_MODAL: 'UPDATED_PASSWORD_SUCCESS_MODAL'
} as const;

// Roles
export const ROLES = {
  PATIENT: 'patient',
  DOCTOR: 'doctor',
  PHARMACY: 'pharmacy'
} as const;

export const ROLE_LABELS: Record<Role, string> = {
  patient: 'Người khám bệnh',
  doctor: 'Bác sĩ',
  pharmacy: 'Nhà thuốc'
};

export const ListMenuKeys = {
  ACCOUNT_INFO: 'account_info',
  BOOKING_INFO: 'booking_info',
  HISTORY: 'history',
  PRESCRIPTIONS: 'prescriptions',
  SCHEDULE_MANAGEMENT: 'schedule_management',
  TREATMENT: 'treatment',
  DRUG_MANAGEMENT: 'drug_management',
  LOGOUT: 'logout',
  BLOG_MANAGEMENT: 'blog_management',
  PROFILE_MEDICAL_INFO: 'profile_medical_info'
} as const;

export const SuccessPageTypes = {
  DOCTOR_PROFILE: 'success-doctor-profile',
  PHARMACY_PROFILE: 'success-pharmacy-profile',
  PHARMACY_PRESCRIPTION: 'success-pharmacy-prescription',
  BOOKING: 'success-booking'
} as const;

export const AppointmentTypes = {
  ONLINE: 'online',
  ONSITE: 'onsite',
  BOTH: 'both'
} as const;

// Storage
export const STORAGE_PATIENT_LAT = 'patient_lat';
export const STORAGE_PATIENT_LNG = 'patient_lng';
export const STORAGE_LOCATION_HISTORY = 'location_history';
