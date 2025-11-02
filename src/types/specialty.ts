export interface SpecialtySub {
  id: number;
  name: string;
  description: string;
}

export interface Specialty {
  id: number;
  name: string;
  subs: SpecialtySub[];
}

export interface SpecialtiesResponse {
  data: Specialty[];
  message: string;
  reason: string;
  metadata: null;
}
