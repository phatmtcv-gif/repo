export interface Specialty {
  id: number;
  name: string;
  symptoms: string[];
}

export interface SpecialtiesResponse {
  data: {
    specialties: Specialty[];
  };
  message: string;
  reason: string;
  metadata: null;
}

