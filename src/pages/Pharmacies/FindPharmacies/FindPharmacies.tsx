import React, { useEffect, useMemo, useState } from 'react';

import { useDebounce, useListPharmacies } from '@/hooks';
import { PharmacyProfile } from '@/types/user';
import { GOOGLE_MAPS_API_KEY } from '@/utils/constants';

import { APIProvider } from '@vis.gl/react-google-maps';

import MapComponent from '../components/MapComponent/MapComponent';
import styles from './FindPharmacies.module.scss';
import SidebarFindPharmacies from './components/SidebarFindPharmacies/SidebarFindPharmacies';

const FindPharmacies: React.FC = () => {
  const [selectedPharmacy, setSelectedPharmacy] = useState<PharmacyProfile | null>(null);
  const [pharmacies, setPharmacies] = useState<PharmacyProfile[]>([]);
  const [searchAddress, setSearchAddress] = useState('Hồ Chí Minh');
  const debouncedSearchAddress = useDebounce(searchAddress, 500);

  const { data: pharmaciesData } = useListPharmacies({
    limit: 10,
    page: 1,
    patient_address: debouncedSearchAddress
  });

  useEffect(() => {
    if (pharmaciesData?.data?.result) {
      setPharmacies(pharmaciesData.data.result);
    }
  }, [pharmaciesData]);

  // Transform pharmacy data to map locations format
  const mapLocations = useMemo(() => {
    return pharmacies
      .filter((pharmacy) => pharmacy.lat && pharmacy.lng)
      .map((pharmacy) => ({
        id: pharmacy.id || 0,
        name: pharmacy.pharmacy_name || '',
        address: pharmacy.address || '',
        phone: pharmacy.phone || '',
        coordinates: {
          lat: pharmacy.lat!,
          lng: pharmacy.lng!
        }
      }));
  }, [pharmacies]);

  const handleMarkerClick = (locationId: number) => {
    const pharmacy = pharmacies.find((p) => p.id === locationId);
    if (pharmacy) {
      setSelectedPharmacy(pharmacy);
    }
  };

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <div className={styles.container}>
        <SidebarFindPharmacies
          selectedPharmacy={selectedPharmacy}
          setSelectedPharmacy={setSelectedPharmacy}
          pharmacies={pharmacies}
          searchAddress={searchAddress}
          setSearchAddress={setSearchAddress}
        />
        <MapComponent
          className={styles.mapContainer}
          locations={mapLocations}
          onMarkerClick={handleMarkerClick}
          selectedLocationId={selectedPharmacy?.id || null}
        />
      </div>
    </APIProvider>
  );
};

export default FindPharmacies;
