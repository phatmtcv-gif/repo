import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { messageSuccess, useAssignPrescriptionToPharmacy, useListPharmacies } from '@/hooks';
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

  const { prescription: prescriptionData } = usePrescription(prescriptionId ? parseInt(prescriptionId, 10) : null);
  const { data: pharmaciesData } = useListPharmacies({
    limit: 10,
    page: 1,
    patient_address: prescriptionDetail?.patient.address || ''
  });
  const { assignPrescriptionToPharmacy } = useAssignPrescriptionToPharmacy();

  useEffect(() => {
    if (prescriptionData?.id) {
      setPrescriptionDetail(prescriptionData);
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

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <div className={styles.container}>
        <SidebarSearchPharmacies
          selectedPharmacy={selectedPharmacy}
          setSelectedPharmacy={setSelectedPharmacy}
          setOpenConfirm={setOpenConfirm}
          pharmacies={pharmacies}
          prescriptionDetail={prescriptionDetail}
        />
        <MapComponent className={styles.mapContainer} />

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
