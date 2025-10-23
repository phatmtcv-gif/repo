declare module '@request' {
  // Patient Registration Request Parameters
  export interface IPatientRegisterRequest {
    phone: string;
    password: string;
    full_name: string;
  }

  export interface IPatientRegisterParam {
    phone: string;
    password: string;
    fullName: string;
  }

  // Generic API Request Parameters
  export interface IApiRequestParam {
    body?: string;
    headers?: Record<string, string>;
    method?: string;
    [key: string]: unknown;
  }
}
