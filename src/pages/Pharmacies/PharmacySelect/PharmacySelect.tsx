import { Button, Card, Input } from 'antd';
import React, { useState } from 'react';

import { BacSiOiLogoImg } from '@/assets/images';
import { GOOGLE_MAPS_API_KEY } from '@/utils/constants';

import { EnvironmentOutlined, PhoneOutlined } from '@ant-design/icons';
import { APIProvider } from '@vis.gl/react-google-maps';

import MapComponent from '../components/MapComponent/MapComponent';
import styles from './PharmacySelect.module.scss';
import ConfirmPharmacyModal from './components/ConfirmPharmacyModal';

interface Pharmacy {
  id: number;
  name: string;
  address: string;
  phone: string;
}

const pharmacies: Pharmacy[] = [
  { id: 1, name: 'Nhà thuốc Ngọc Minh 2', address: '25A Nguyễn Bỉnh Khiêm, P. Quận 1, TP.HCM', phone: '083 9909 312' },
  { id: 2, name: 'Nhà thuốc Trí Tâm 2', address: '25A Nguyễn Bỉnh Khiêm, P. Quận 1, TP.HCM', phone: '083 9909 312' },
  {
    id: 3,
    name: 'Chuỗi Nhà thuốc Ngọc Minh Hai Bà Trưng',
    address: '25A Nguyễn Bỉnh Khiêm, P. Quận 1, TP.HCM',
    phone: '083 9909 312'
  }
];

const PharmacySelect: React.FC = () => {
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [search, setSearch] = useState('');

  const filteredPharmacies = pharmacies.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <div className={styles.container}>
        <div className={styles.sidebar}>
          <div className={styles.header}>
            <div className={styles.patientInfo}>
              <div className={styles.avatar}></div>
              <div>
                <p className={styles.name}>Nguyễn Thanh Tâm</p>
                <p className={styles.desc}>Chọn nhà thuốc để xử lý đơn</p>
              </div>
            </div>
          </div>

          <Input.Search
            placeholder='Nhập địa chỉ nhà thuốc'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.search}
          />

          <div className={styles.list}>
            {filteredPharmacies.map((pharmacy) => (
              <Card key={pharmacy.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <img src={BacSiOiLogoImg} alt='icon' className={styles.icon} />
                  <div>
                    <p className={styles.pharmacyName}>{pharmacy.name}</p>
                    <span className={styles.tag}>BacsiOi đối tác</span>
                  </div>
                </div>
                <p className={styles.address}>
                  <EnvironmentOutlined /> {pharmacy.address}
                </p>
                <p className={styles.phone}>
                  <PhoneOutlined /> {pharmacy.phone}
                </p>
                <Button type='default' className={styles.mapBtn}>
                  Tìm địa chỉ
                </Button>
                <Button
                  type='primary'
                  className={styles.selectBtn}
                  onClick={() => {
                    setSelectedPharmacy(pharmacy);
                    setOpenConfirm(true);
                  }}
                >
                  Chọn nhà thuốc
                </Button>
              </Card>
            ))}
          </div>
        </div>
        <MapComponent
          locations={[
            {
              name: 'Nhà thuốc Ngọc Minh 2',
              address: '25A Nguyễn Bỉnh Khiêm, P. Quận 1, TP.HCM',
              coordinates: { lat: 10.779783, lng: 106.700939 },
              id: 1,
              phone: '083 9909 312'
            }
          ]}
          defaultZoom={1}
          className={styles.mapContainer}
        />

        {selectedPharmacy && (
          <ConfirmPharmacyModal open={openConfirm} onCancel={() => setOpenConfirm(false)} pharmacy={selectedPharmacy} />
        )}
      </div>
    </APIProvider>
  );
};

export default PharmacySelect;
