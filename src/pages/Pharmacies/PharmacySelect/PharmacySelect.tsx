import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { messageSuccess, useAssignPrescriptionToPharmacy, useDebounce, useListPharmacies } from '@/hooks';
import { usePrescription } from '@/hooks/services/prescription/usePrescription';
import { PrescriptionResponse } from '@/types/prescription';
import { PharmacyProfile } from '@/types/user';
import { ROUTES } from '@/utils';
import { GOOGLE_MAPS_API_KEY, SuccessPageTypes } from '@/utils/constants';

import { APIProvider } from '@vis.gl/react-google-maps';

import MapComponent from '../components/MapComponent/MapComponent';
import styles from './PharmacySelect.module.scss';
import ConfirmPharmacyModal from './components/ConfirmPharmacyModal';
import SidebarSearchPharmacies from './components/SidebarSearchPharmacies/SidebarSearchPharmacies';

const PharmacySelect: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const prescriptionId = searchParams.get('prescription_id');

  const [openConfirm, setOpenConfirm] = useState(false);
  const [prescriptionDetail, setPrescriptionDetail] = useState<PrescriptionResponse | null>(null);
  const [selectedPharmacy, setSelectedPharmacy] = useState<PharmacyProfile | null>(null);
  const [pharmacies, setPharmacies] = useState<PharmacyProfile[]>([]);
  const [searchAddress, setSearchAddress] = useState('');
  const debouncedSearchAddress = useDebounce(searchAddress, 500);

  const { prescription: prescriptionData } = usePrescription(prescriptionId ? parseInt(prescriptionId, 10) : null);
  const { data: pharmaciesData } = useListPharmacies({
    limit: 10,
    page: 1,
    patient_address: debouncedSearchAddress
  });
  const { assignPrescriptionToPharmacy } = useAssignPrescriptionToPharmacy();

  useEffect(() => {
    if (prescriptionData?.id) {
      setPrescriptionDetail(prescriptionData);
      if (prescriptionData.patient?.address) {
        setSearchAddress(prescriptionData.patient.address);
      }
    }
  }, [prescriptionData]);

  useEffect(() => {
    if (pharmaciesData?.data?.result) {
      setPharmacies(pharmaciesData.data.result);
    }
  }, [pharmaciesData]);

  const handleAssignPrescriptionToPharmacy = async () => {
    setOpenConfirm(false);

    const res = await assignPrescriptionToPharmacy(prescriptionDetail?.id || 0, selectedPharmacy?.id || 0);
    if (res?.data?.id) {
      messageSuccess('Gán đơn thuốc thành công');
      navigate(ROUTES.SUCCESS_BOOKING, {
        state: {
          type: SuccessPageTypes.PHARMACY_PRESCRIPTION,
          data: {
            pharmacyName: selectedPharmacy?.pharmacy_name
          }
        }
      });
    }
  };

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
        <SidebarSearchPharmacies
          selectedPharmacy={selectedPharmacy}
          setSelectedPharmacy={setSelectedPharmacy}
          setOpenConfirm={setOpenConfirm}
          pharmacies={pharmacies}
          searchAddress={searchAddress}
          setSearchAddress={setSearchAddress}
          prescriptionDetail={prescriptionDetail}
        />
        <MapComponent
          className={styles.mapContainer}
          locations={mapLocations}
          onMarkerClick={handleMarkerClick}
          selectedLocationId={selectedPharmacy?.id || null}
        />

        {selectedPharmacy && (
          <ConfirmPharmacyModal
            open={openConfirm}
            handleConfirm={handleAssignPrescriptionToPharmacy}
            onCancel={() => setOpenConfirm(false)}
            pharmacy={selectedPharmacy}
          />
        )}
      </div>
    </APIProvider>
  );
};

export default PharmacySelect;
