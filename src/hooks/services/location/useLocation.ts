// Placeholder implementation with mock data for provinces and districts
// TODO: Replace with actual API calls when endpoints are ready

export interface Province {
  id: string;
  name: string;
}

export interface District {
  id: string;
  name: string;
  provinceId: string;
}

// Mock provinces data
const MOCK_PROVINCES: Province[] = [
  { id: 'hcm', name: 'Hồ Chí Minh' },
  { id: 'hn', name: 'Hà Nội' },
  { id: 'dn', name: 'Đà Nẵng' },
  { id: 'ct', name: 'Cần Thơ' },
  { id: 'hp', name: 'Hải Phòng' }
];

// Mock districts data
const MOCK_DISTRICTS: District[] = [
  // Ho Chi Minh districts
  { id: 'hcm-q1', name: 'Quận 1', provinceId: 'hcm' },
  { id: 'hcm-q2', name: 'Quận 2', provinceId: 'hcm' },
  { id: 'hcm-q3', name: 'Quận 3', provinceId: 'hcm' },
  { id: 'hcm-q10', name: 'Quận 10', provinceId: 'hcm' },
  { id: 'hcm-tb', name: 'Quận Tân Bình', provinceId: 'hcm' },
  
  // Hanoi districts
  { id: 'hn-hk', name: 'Quận Hoàn Kiếm', provinceId: 'hn' },
  { id: 'hn-bd', name: 'Quận Ba Đình', provinceId: 'hn' },
  { id: 'hn-dt', name: 'Quận Đống Đa', provinceId: 'hn' },
  { id: 'hn-hm', name: 'Quận Hai Bà Trưng', provinceId: 'hn' },
  
  // Da Nang districts
  { id: 'dn-hc', name: 'Quận Hải Châu', provinceId: 'dn' },
  { id: 'dn-tk', name: 'Quận Thanh Khê', provinceId: 'dn' },
  { id: 'dn-sn', name: 'Quận Sơn Trà', provinceId: 'dn' },
  
  // Can Tho districts
  { id: 'ct-nk', name: 'Quận Ninh Kiều', provinceId: 'ct' },
  { id: 'ct-bt', name: 'Quận Bình Thủy', provinceId: 'ct' },
  
  // Hai Phong districts
  { id: 'hp-hd', name: 'Quận Hồng Bàng', provinceId: 'hp' },
  { id: 'hp-lc', name: 'Quận Lê Chân', provinceId: 'hp' }
];

/**
 * Hook to fetch all provinces
 * @returns Object with provinces data and loading state
 */
export function useProvinces() {
  return {
    data: MOCK_PROVINCES,
    isLoading: false
  };
}

/**
 * Hook to fetch districts filtered by province
 * @param provinceId - The ID of the province to filter districts by
 * @returns Object with districts data and loading state
 */
export function useDistricts(provinceId?: string) {
  // Filter districts based on provinceId
  const filteredDistricts = provinceId 
    ? MOCK_DISTRICTS.filter(d => d.provinceId === provinceId)
    : [];
    
  return {
    data: filteredDistricts,
    isLoading: false
  };
}
