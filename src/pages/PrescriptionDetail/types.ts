export type DrugItem = {
  id: string;
  name: string;
  qty: number;
  unit: string;
  usage: string;
  price: number | null;
};

export type Patient = {
  name: string;
  gender: string;
  phone: string;
};

export type Doctor = {
  name: string;
  department: string;
  date: string;
};

export type Prescription = {
  code: string;
  status: 'pending' | 'completed' | 'processing' | 'cancelled';
  patient: Patient;
  doctor: Doctor;
  diagnosis: string;
  items: DrugItem[];
};


