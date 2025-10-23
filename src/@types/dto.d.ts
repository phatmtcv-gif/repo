declare module '@dto' {
  // Patient Registration DTOs
  export interface IPatientRegisterResponse {
    id: string;
    phone: string;
    full_name: string;
    created_at: string;
    updated_at: string;
  }

  export interface IApiErrorResponse {
    data?: null;
    message?: string;
    metadata?: string;
    reason?: string;
    // Legacy fields for backward compatibility
    code?: string;
    details?: {
      message?: string;
      [key: string]: unknown;
    };
    [key: string]: unknown;
  }
}
