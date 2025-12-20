// Step 1: Personal Info
export interface PersonalInfoData {
  gender?: 'male' | 'female';
  dateOfBirth?: string; // ISO date format: "1990-01-01"
  email?: string;
  occupation?: string; // office_worker | worker | other
}

// Step 2: Address & Emergency Contact
export interface AddressContactData {
  province?: string; // Province/City ID or name
  district?: string; // District/Ward ID or name
  currentAddress?: string;
  maritalStatus?: 'married' | 'single';
  emergencyContactName?: string;
  emergencyContactPhone?: string;
}

// Step 3: Physical Info
export interface PhysicalInfoData {
  weight?: number; // in kg
  height?: number; // in cm
  bloodType?: 'O' | 'A' | 'B' | 'AB';
  bloodPressureSystolic?: number; // e.g., 120
  bloodPressureDiastolic?: number; // e.g., 80
}

// Step 4: Medical Conditions
export interface MedicalConditionsData {
  respiratoryCondition?: 'yes' | 'no' | 'rarely' | string;
  foodDrugAllergy?: 'yes' | 'no' | 'rarely' | string;
  digestiveCondition?: 'yes' | 'no' | 'rarely' | string;
  headacheFrequency?: 'yes' | 'no' | 'rarely' | string;
}

// Step 5: Detailed Medical Info
export interface DiseaseRecord {
  id: string; // unique ID for tracking
  disease: string; // disease name from dropdown
  notes: string; // notes for this disease
  documents: string[]; // uploaded document URLs for this disease
}

export interface DetailedMedicalData {
  diseaseRecords: DiseaseRecord[]; // array of disease records
}

// Complete Patient Onboarding Data (all steps combined)
export interface PatientOnboardingFormData {
  personalInfo?: PersonalInfoData;
  addressContact?: AddressContactData;
  physicalInfo?: PhysicalInfoData;
  medicalConditions?: MedicalConditionsData;
  detailedMedical?: DetailedMedicalData;
}

// API Payload (flattened structure for backend)
export interface PatientOnboardingPayload {
  // Personal Info
  gender?: 'male' | 'female';
  date_of_birth?: string;
  email?: string;
  occupation?: string;

  // Address & Contact
  province?: string;
  district?: string;
  current_address?: string;
  marital_status?: 'married' | 'single';
  emergency_contact_name?: string;
  emergency_contact_phone?: string;

  // Physical Info
  weight?: number;
  height?: number;
  blood_type?: 'O' | 'A' | 'B' | 'AB';
  blood_pressure_systolic?: number;
  blood_pressure_diastolic?: number;

  // Medical Conditions
  respiratory_condition?: string;
  food_drug_allergy?: string;
  digestive_condition?: string;
  headache_frequency?: string;

  // Detailed Medical (restructured)
  disease_records?: {
    disease: string;
    notes: string;
    document_urls: string[];
  }[];
}

// Helper function to transform form data to API payload
export const transformToApiPayload = (
  formData: PatientOnboardingFormData
): PatientOnboardingPayload => {
  return {
    // Personal Info (camelCase to snake_case) - only include if defined
    ...(formData.personalInfo?.gender && { gender: formData.personalInfo.gender }),
    ...(formData.personalInfo?.dateOfBirth && { date_of_birth: formData.personalInfo.dateOfBirth }),
    ...(formData.personalInfo?.email && { email: formData.personalInfo.email }),
    ...(formData.personalInfo?.occupation && { occupation: formData.personalInfo.occupation }),

    // Address & Contact - only include if defined
    ...(formData.addressContact?.province && { province: formData.addressContact.province }),
    ...(formData.addressContact?.district && { district: formData.addressContact.district }),
    ...(formData.addressContact?.currentAddress && { current_address: formData.addressContact.currentAddress }),
    ...(formData.addressContact?.maritalStatus && { marital_status: formData.addressContact.maritalStatus }),
    ...(formData.addressContact?.emergencyContactName && { emergency_contact_name: formData.addressContact.emergencyContactName }),
    ...(formData.addressContact?.emergencyContactPhone && { emergency_contact_phone: formData.addressContact.emergencyContactPhone }),

    // Physical Info - only include if defined
    ...(formData.physicalInfo?.weight && { weight: formData.physicalInfo.weight }),
    ...(formData.physicalInfo?.height && { height: formData.physicalInfo.height }),
    ...(formData.physicalInfo?.bloodType && { blood_type: formData.physicalInfo.bloodType }),
    ...(formData.physicalInfo?.bloodPressureSystolic && { blood_pressure_systolic: formData.physicalInfo.bloodPressureSystolic }),
    ...(formData.physicalInfo?.bloodPressureDiastolic && { blood_pressure_diastolic: formData.physicalInfo.bloodPressureDiastolic }),

    // Medical Conditions - only include if defined
    ...(formData.medicalConditions?.respiratoryCondition && { respiratory_condition: formData.medicalConditions.respiratoryCondition }),
    ...(formData.medicalConditions?.foodDrugAllergy && { food_drug_allergy: formData.medicalConditions.foodDrugAllergy }),
    ...(formData.medicalConditions?.digestiveCondition && { digestive_condition: formData.medicalConditions.digestiveCondition }),
    ...(formData.medicalConditions?.headacheFrequency && { headache_frequency: formData.medicalConditions.headacheFrequency }),

    // Detailed Medical
    ...(formData.detailedMedical?.diseaseRecords && {
      disease_records: formData.detailedMedical.diseaseRecords.map((record) => ({
        disease: record.disease,
        notes: record.notes,
        document_urls: record.documents
      }))
    })
  };
};
