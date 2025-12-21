// Location data hooks using actual provinces.json
import provincesData from '@/json/provinces.json';

export interface Province {
  name: string;
  code: number;
  districts: District[];
}

export interface District {
  name: string;
  code: number;
  wards: Ward[];
}

export interface Ward {
  name: string;
  code: number;
}

/**
 * Hook to fetch all provinces
 * @returns Object with provinces data and loading state
 */
export function useProvinces() {
  const provinces: Province[] = provincesData as Province[];

  return {
    data: provinces.map((p) => ({ name: p.name, code: p.code })),
    isLoading: false
  };
}

/**
 * Hook to fetch districts filtered by province
 * @param provinceCode - The code of the province to filter districts by
 * @returns Object with districts data and loading state
 */
export function useDistricts(provinceCode?: number | string) {
  const provinces: Province[] = provincesData as Province[];

  // Convert to number if string is provided
  const code = typeof provinceCode === 'string' ? parseInt(provinceCode, 10) : provinceCode;

  // Find the province by code
  const province = code ? provinces.find((p) => p.code === code) : null;

  // Get districts from the found province
  const districts = province?.districts || [];

  return {
    data: districts.map((d) => ({ name: d.name, code: d.code })),
    isLoading: false
  };
}

/**
 * Hook to fetch wards filtered by province and district
 * @param provinceCode - The code of the province
 * @param districtCode - The code of the district to filter wards by
 * @returns Object with wards data and loading state
 */
export function useWards(provinceCode?: number | string, districtCode?: number | string) {
  const provinces: Province[] = provincesData as Province[];

  // Convert to numbers if strings are provided
  const pCode = typeof provinceCode === 'string' ? parseInt(provinceCode, 10) : provinceCode;
  const dCode = typeof districtCode === 'string' ? parseInt(districtCode, 10) : districtCode;

  // Find the province and district
  const province = pCode ? provinces.find((p) => p.code === pCode) : null;
  const district = province && dCode ? province.districts.find((d) => d.code === dCode) : null;

  // Get wards from the found district
  const wards = district?.wards || [];

  return {
    data: wards.map((w) => ({ name: w.name, code: w.code })),
    isLoading: false
  };
}
