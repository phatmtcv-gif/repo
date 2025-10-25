import { ROLES } from '@/utils/constants';

import { ResponseBacSiOi } from './utils';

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
  full_name: string;
  device_id?: string;
}

export interface RegisterDoctorParams {
  phone: string;
  password: string;
  full_name: string;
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

export type UserResponse = ResponseBacSiOi<User>;
export type LoginResponse = ResponseBacSiOi<LoginDataResponse>;
