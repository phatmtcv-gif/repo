# External Patient Data Submission Hook

This document explains how to use the `useSubmitExternalPatientData` hook to submit patient onboarding data with Vietnamese JSON keys.

## Overview

The `useSubmitExternalPatientData` hook accepts patient data with Vietnamese-keyed JSON format and submits it directly to the `/api/v1/patient/onboarding` API endpoint without any transformation.

## Files Created/Modified

### New Files
1. **`src/types/external-patient.ts`** - TypeScript interfaces for Vietnamese data format
2. **`src/examples/useSubmitExternalPatientData.example.tsx`** - Complete usage example

### Modified Files
1. **`src/hooks/services/patient/usePatient.ts`** - Added `useSubmitExternalPatientData` hook

## Hook Usage

```typescript
import { useSubmitExternalPatientData } from '@/hooks/services/patient/usePatient';
import type { VietnamesePatientData } from '@/types/external-patient';

function MyComponent() {
  const { submitExternalData, isLoading, error } = useSubmitExternalPatientData();

  const handleSubmit = async () => {
    const vietnameseData: VietnamesePatientData = {
      gioi_tinh: 'Nam',
      ngay_sinh: '15/12/1991',
      email: 'patient@example.com',
      nghe_nghiep_hien_tai: 'Về hưu',
      cho_o_hien_tai: {
        ma_tinh: 80,
        ma_huyen: 794,
        ma_xa: 27895,
        ten_duong: 'Ấp 3, xã Hướng Thọ Phú'
      },
      tinh_trang_hon_nhan: 'Đã kết hôn',
      ten_nguoi_lien_lac_khan_cap: 'Hoàng Văn Dũng',
      so_dien_thoai_nguoi_lien_lac_khan_cap: '0934567890',
      can_nang: 58,
      chieu_cao: 162,
      nhom_mau: 'B+',
      huyet_ap_cao_nhat: 148,
      huyet_ap_thap_nhat: 88,
      ban_co_mac_benh_ho_hap_khong: 'Có',
      ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong: 'Không',
      ban_co_hay_mac_benh_tieu_hoa_khong: 'Có',
      ban_co_hay_bi_dau_dau_khong: 'Có',
      tieu_su_benh_an: [
        {
          ten_tieu_su_benh_an: 'Chẩn đoán hen phế quản',
          ten_benh: 'Hen phế quản',
          ghi_chu: 'Chẩn đoán hen suyễn mức độ nhẹ...',
          tai_lieu: ['file1.pdf', 'file2.pdf']
        }
      ]
    };

    try {
      const response = await submitExternalData(vietnameseData);
      console.log('Success:', response);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <button onClick={handleSubmit} disabled={isLoading}>
      {isLoading ? 'Đang gửi...' : 'Gửi dữ liệu'}
    </button>
  );
}
```

## Data Structure

### Vietnamese Patient Data Interface

```typescript
interface VietnamesePatientData {
  gioi_tinh?: string;                                   // "Nam" | "Nữ"
  ngay_sinh?: string;                                   // "DD/MM/YYYY"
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

interface VietnameseDiseaseRecord {
  ten_tieu_su_benh_an?: string;
  ten_benh: string;
  ghi_chu: string;
  tai_lieu: string[];
}
```

## API Endpoint

- **URL**: `POST /api/v1/patient/onboarding`
- **Request Body**: Vietnamese JSON format (as shown above)
- **Response**: Standard API response with patient onboarding confirmation

## Key Features

1. **Type Safety**: Full TypeScript support with proper interfaces
2. **No Transformation**: Data is sent as-is in Vietnamese format
3. **Nested Address**: `cho_o_hien_tai` remains nested with Vietnamese keys
4. **Date Format**: Dates stay in "DD/MM/YYYY" format
5. **Loading State**: Built-in `isLoading` state management
6. **Error Handling**: Built-in `error` state management
7. **Profile Refresh**: Automatically refreshes profile data after submission

## Return Values

The hook returns an object with:

```typescript
{
  submitExternalData: (data: VietnamesePatientData) => Promise<VietnamesePatientDataResponse | null | undefined>,
  isLoading: boolean,
  error: Error | null,
  isMutating: boolean
}
```

## Complete Example

See `src/examples/useSubmitExternalPatientData.example.tsx` for a complete working example with all fields populated.

## Field Mapping Reference

| Vietnamese Key | Description | Type | Example |
|---------------|-------------|------|---------|
| `gioi_tinh` | Gender | string | "Nam", "Nữ" |
| `ngay_sinh` | Date of birth | string | "15/12/1991" |
| `email` | Email address | string | "patient@example.com" |
| `nghe_nghiep_hien_tai` | Current occupation | string | "Về hưu" |
| `cho_o_hien_tai.ma_tinh` | Province code | number | 80 |
| `cho_o_hien_tai.ma_huyen` | District code | number | 794 |
| `cho_o_hien_tai.ma_xa` | Ward code | number | 27895 |
| `cho_o_hien_tai.ten_duong` | Street address | string | "Ấp 3, xã Hướng Thọ Phú" |
| `tinh_trang_hon_nhan` | Marital status | string | "Đã kết hôn" |
| `ten_nguoi_lien_lac_khan_cap` | Emergency contact name | string | "Hoàng Văn Dũng" |
| `so_dien_thoai_nguoi_lien_lac_khan_cap` | Emergency contact phone | string | "0934567890" |
| `can_nang` | Weight (kg) | number | 58 |
| `chieu_cao` | Height (cm) | number | 162 |
| `nhom_mau` | Blood type | string | "B+" |
| `huyet_ap_cao_nhat` | Systolic blood pressure | number | 148 |
| `huyet_ap_thap_nhat` | Diastolic blood pressure | number | 88 |
| `ban_co_mac_benh_ho_hap_khong` | Respiratory condition | string | "Có" / "Không" |
| `ban_co_di_ung_voi_thuc_pham_hoac_thuoc_khong` | Food/drug allergies | string | "Có" / "Không" |
| `ban_co_hay_mac_benh_tieu_hoa_khong` | Digestive issues | string | "Có" / "Không" |
| `ban_co_hay_bi_dau_dau_khong` | Headache frequency | string | "Có" / "Không" |
| `tieu_su_benh_an[].ten_benh` | Disease name | string | "Hen phế quản" |
| `tieu_su_benh_an[].ghi_chu` | Medical notes | string | "Chẩn đoán..." |
| `tieu_su_benh_an[].tai_lieu` | Document URLs | string[] | ["file1.pdf"] |

## Notes

- All fields are optional
- The hook uses the same endpoint as `useSubmitPatientOnboarding` but accepts Vietnamese format
- The API is already configured to accept Vietnamese keys
- No transformation or mapping is performed on the data


