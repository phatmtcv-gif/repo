import { ResponseBacSiOi } from './utils';

// Vietnamese Patient Data Structure (External API Format)
export interface VietnamesePatientData {
  gioi_tinh?: string; // "Nam" | "Nữ"
  ngay_sinh?: string; // "DD/MM/YYYY" format
  email?: string;
  nghe_nghiep_hien_tai?: string;
  cho_o_hien_tai?: {
    ma_tinh?: number;
    ma_huyen?: number;
    ma_xa?: number;
    ten_duong?: string;
  };
  tinh_trang_hon_nhan?: string;
  ten_nguoi_lien_lac_khan_cap?: string;
  so_dien_thoai_nguoi_lien_lac_khan_cap?: string;
  can_nang?: number;
  chieu_cao?: number;
  nhom_mau?: string;
  huyet_ap_cao_nhat?: number;
  huyet_ap_thap_nhat?: number;
  ban_co_mac_benh_ho_hap_khong?: string;
  ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong?: string;
  ban_co_hay_mac_benh_tieu_hoa_khong?: string;
  ban_co_hay_bi_dau_dau_khong?: string;
  tieu_su_benh_an?: VietnameseDiseaseRecord[];
}

export interface VietnameseDiseaseRecord {
  ten_tieu_su_benh_an?: string;
  ten_benh: string;
  ghi_chu: string;
  tai_lieu: string[];
}

// API Response Types
export interface PatientOnboardingResponse {
  id: number;
  message?: string;
}

export type VietnamesePatientDataResponse = ResponseBacSiOi<PatientOnboardingResponse>;

