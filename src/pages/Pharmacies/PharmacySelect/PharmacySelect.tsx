import React, { useState } from 'react';

import { PharmacyProfile } from '@/types/user';
import { GOOGLE_MAPS_API_KEY } from '@/utils/constants';

import { APIProvider } from '@vis.gl/react-google-maps';

import MapComponent from '../components/MapComponent/MapComponent';
import styles from './PharmacySelect.module.scss';
import ConfirmPharmacyModal from './components/ConfirmPharmacyModal';
import SidebarSearchPharmacies from './components/SidebarSearchPharmacies/SidebarSearchPharmacies';

const pharmacies: PharmacyProfile[] = [
  {
    id: 1,
    pharmacy_name: 'Nhà thuốc Ngọc Minh 2',
    address: '25A Nguyễn Bỉnh Khiêm, P. Quận 1, TP.HCM',
    phone: '083 9909 312'
  },
  {
    id: 2,
    pharmacy_name: 'Nhà thuốc Trí Tâm 2',
    address: '25A Nguyễn Bỉnh Khiêm, P. Quận 1, TP.HCM',
    phone: '083 9909 312'
  },
  {
    id: 3,
    pharmacy_name: 'Chuỗi Nhà thuốc Ngọc Minh Hai Bà Trưng',
    address: '25A Nguyễn Bỉnh Khiêm, P. Quận 1, TP.HCM',
    phone: '083 9909 312'
  }
];

const PharmacySelect: React.FC = () => {
  const [selectedPharmacy, setSelectedPharmacy] = useState<PharmacyProfile | null>(null);
  const [openConfirm, setOpenConfirm] = useState(false);

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <div className={styles.container}>
        <SidebarSearchPharmacies
          selectedPharmacy={selectedPharmacy}
          setSelectedPharmacy={setSelectedPharmacy}
          setOpenConfirm={setOpenConfirm}
          pharmacies={pharmacies}
        />
        <MapComponent className={styles.mapContainer} />

        {selectedPharmacy && (
          <ConfirmPharmacyModal open={openConfirm} onCancel={() => setOpenConfirm(false)} pharmacy={selectedPharmacy} />
        )}
      </div>
    </APIProvider>
  );
};

export default PharmacySelect;
