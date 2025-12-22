import { VietnamesePatientData } from '@/types/external-patient';

// Step 1: Personal Info
export interface PersonalInfoData {
  gender?: 'male' | 'female';
  dateOfBirth?: string; // ISO date format: "1990-01-01"
  email?: string;
  occupation?: string; // Vietnamese label value
}

// Step 2: Address & Emergency Contact
export interface AddressContactData {
  province?: string; // Province/City code
  district?: string; // District code
  ward?: string; // Ward/Commune code
  currentAddress?: string;
  maritalStatus?: string; // Vietnamese label value
  emergencyContactName?: string;
  emergencyContactPhone?: string;
}

// Step 3: Physical Info
export interface PhysicalInfoData {
  weight?: number; // in kg
  height?: number; // in cm
  bloodType?: 'O+' | 'O-' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-';
  bloodPressureSystolic?: number; // e.g., 120
  bloodPressureDiastolic?: number; // e.g., 80
}

// Step 4: Medical Conditions
export interface MedicalConditionsData {
  respiratoryCondition?: string; // Vietnamese label value
  foodDrugAllergy?: string; // Vietnamese label value
  digestiveCondition?: string; // Vietnamese label value
  headacheFrequency?: string; // Vietnamese label value
}

// Step 5: Detailed Medical Info
export interface DiseaseRecord {
  id: string; // unique ID for tracking
  recordTitle?: string; // title of the medical record (ten_tieu_su_benh_an)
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
  province_code?: string;
  district_code?: string;
  ward_code?: string;
  current_address?: string;
  marital_status?: string;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;

  // Physical Info
  weight?: number;
  height?: number;
  blood_type?: 'O+' | 'O-' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-';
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

// Helper function to transform form data to API payload (English snake_case - OLD)
export const transformToApiPayload = (formData: PatientOnboardingFormData): PatientOnboardingPayload => {
  return {
    // Personal Info (camelCase to snake_case) - only include if defined
    ...(formData.personalInfo?.gender !== undefined && { gender: formData.personalInfo.gender }),
    ...(formData.personalInfo?.dateOfBirth !== undefined && { date_of_birth: formData.personalInfo.dateOfBirth }),
    ...(formData.personalInfo?.email !== undefined && { email: formData.personalInfo.email }),
    ...(formData.personalInfo?.occupation !== undefined && { occupation: formData.personalInfo.occupation }),

    // Address & Contact - only include if not undefined (includes 0 values)
    ...(formData.addressContact?.province !== undefined && {
      province_code: String(formData.addressContact.province)
    }),
    ...(formData.addressContact?.district !== undefined && {
      district_code: String(formData.addressContact.district)
    }),
    ...(formData.addressContact?.ward !== undefined && { ward_code: String(formData.addressContact.ward) }),
    ...(formData.addressContact?.currentAddress !== undefined && {
      current_address: formData.addressContact.currentAddress
    }),
    ...(formData.addressContact?.maritalStatus !== undefined && {
      marital_status: formData.addressContact.maritalStatus
    }),
    ...(formData.addressContact?.emergencyContactName !== undefined && {
      emergency_contact_name: formData.addressContact.emergencyContactName
    }),
    ...(formData.addressContact?.emergencyContactPhone !== undefined && {
      emergency_contact_phone: formData.addressContact.emergencyContactPhone
    }),

    // Physical Info - only include if not undefined (includes 0 values)
    ...(formData.physicalInfo?.weight !== undefined && { weight: formData.physicalInfo.weight }),
    ...(formData.physicalInfo?.height !== undefined && { height: formData.physicalInfo.height }),
    ...(formData.physicalInfo?.bloodType !== undefined && { blood_type: formData.physicalInfo.bloodType }),
    ...(formData.physicalInfo?.bloodPressureSystolic !== undefined && {
      blood_pressure_systolic: formData.physicalInfo.bloodPressureSystolic
    }),
    ...(formData.physicalInfo?.bloodPressureDiastolic !== undefined && {
      blood_pressure_diastolic: formData.physicalInfo.bloodPressureDiastolic
    }),

    // Medical Conditions - only include if not undefined
    ...(formData.medicalConditions?.respiratoryCondition !== undefined && {
      respiratory_condition: formData.medicalConditions.respiratoryCondition
    }),
    ...(formData.medicalConditions?.foodDrugAllergy !== undefined && {
      food_drug_allergy: formData.medicalConditions.foodDrugAllergy
    }),
    ...(formData.medicalConditions?.digestiveCondition !== undefined && {
      digestive_condition: formData.medicalConditions.digestiveCondition
    }),
    ...(formData.medicalConditions?.headacheFrequency !== undefined && {
      headache_frequency: formData.medicalConditions.headacheFrequency
    }),

    // Detailed Medical
    ...(formData.detailedMedical?.diseaseRecords !== undefined && {
      disease_records: formData.detailedMedical.diseaseRecords.map((record) => ({
        disease: record.disease,
        notes: record.notes,
        document_urls: record.documents
      }))
    })
  };
};

// Helper function to transform form data to Vietnamese API payload (NEW)
export const transformToVietnameseApiPayload = (formData: PatientOnboardingFormData): VietnamesePatientData => {
  // Convert gender to Vietnamese
  return {
    ...(formData.personalInfo?.occupation !== undefined && {
      nghe_nghiep_hien_tai: formData.personalInfo.occupation
    }),

    // Address - nested Vietnamese format

    // Contact Info - Vietnamese keys
    ...(formData.addressContact?.maritalStatus !== undefined && {
      tinh_trang_hon_nhan: formData.addressContact.maritalStatus
    }),
    ...(formData.addressContact?.emergencyContactName !== undefined && {
      ten_nguoi_lien_lac_khan_cap: formData.addressContact.emergencyContactName
    }),
    ...(formData.addressContact?.emergencyContactPhone !== undefined && {
      so_dien_thoai_nguoi_lien_lac_khan_cap: formData.addressContact.emergencyContactPhone
    }),

    // Physical Info - Vietnamese keys
    ...(formData.physicalInfo?.weight !== undefined && { can_nang: formData.physicalInfo.weight }),
    ...(formData.physicalInfo?.height !== undefined && { chieu_cao: formData.physicalInfo.height }),
    ...(formData.physicalInfo?.bloodType !== undefined && { nhom_mau: formData.physicalInfo.bloodType }),
    ...(formData.physicalInfo?.bloodPressureSystolic !== undefined && {
      huyet_ap_cao_nhat: formData.physicalInfo.bloodPressureSystolic
    }),
    ...(formData.physicalInfo?.bloodPressureDiastolic !== undefined && {
      huyet_ap_thap_nhat: formData.physicalInfo.bloodPressureDiastolic
    }),

    // Medical Conditions - Vietnamese keys
    ...(formData.medicalConditions?.respiratoryCondition !== undefined && {
      ban_co_mac_benh_ho_hap_khong: formData.medicalConditions.respiratoryCondition
    }),
    ...(formData.medicalConditions?.foodDrugAllergy !== undefined && {
      ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong: formData.medicalConditions.foodDrugAllergy
    }),
    ...(formData.medicalConditions?.digestiveCondition !== undefined && {
      ban_co_hay_mac_benh_tieu_hoa_khong: formData.medicalConditions.digestiveCondition
    }),
    ...(formData.medicalConditions?.headacheFrequency !== undefined && {
      ban_co_hay_bi_dau_dau_khong: formData.medicalConditions.headacheFrequency
    }),

    // Detailed Medical - Vietnamese keys
    ...(formData.detailedMedical?.diseaseRecords !== undefined &&
      formData.detailedMedical.diseaseRecords.length > 0 && {
        tieu_su_benh_an: formData.detailedMedical.diseaseRecords.map((record) => ({
          ten_tieu_su_benh_an: record.recordTitle || record.disease, // Use recordTitle if provided, fallback to disease
          ten_benh: record.disease,
          ghi_chu: record.notes,
          tai_lieu: record.documents
        }))
      })
  };
};
