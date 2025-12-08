import { Card } from 'antd';
import React from 'react';

import { IconMarkerPin01, IconNavigationPointer01, IconPhone, IconSearch } from '@/assets/Icons';
import { BacSiOiLogoImg } from '@/assets/images';
import { Button, Tag } from '@/components/ui';
import Input from '@/components/ui/Input/Input';
import { PharmacyProfile } from '@/types/user';

import styles from './SidebarFindPharmacies.module.scss';

interface SidebarFindPharmaciesProps {
  selectedPharmacy: PharmacyProfile | null;
  setSelectedPharmacy: (pharmacy: PharmacyProfile | null) => void;
  pharmacies: PharmacyProfile[];
  searchAddress: string;
  setSearchAddress: (value: string) => void;
}

const SidebarFindPharmacies = ({
  selectedPharmacy,
  pharmacies,
  searchAddress,
  setSearchAddress
}: SidebarFindPharmaciesProps) => {
  const handleOpenGoogleMaps = (pharmacy: PharmacyProfile) => {
    const address = encodeURIComponent(pharmacy.address || '');
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${address}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <h3 className={styles.title}>Tìm nhà thuốc</h3>
        <p className={styles.desc}>Tìm kiếm nhà thuốc gần bạn</p>
      </div>

      <Input
        prefix={<IconSearch color='text/secondary' />}
        placeholder='Nhập địa chỉ nhà thuốc'
        value={searchAddress}
        onChange={(e) => setSearchAddress(e.target.value)}
        className={styles.search}
      />

      <div className={styles.list}>
        <h4 className={styles.listTitle}>Nhà thuốc ({pharmacies.length})</h4>
        {pharmacies.map((pharmacy) => (
          <Card
            key={pharmacy.id}
            className={`${styles.card} ${selectedPharmacy?.id === pharmacy.id ? styles.selected : ''}`}
          >
            <div className={styles.cardHeader}>
              <img src={BacSiOiLogoImg} alt='icon' className={styles.icon} />
              <div>
                <p className={styles.pharmacyName}>{pharmacy.pharmacy_name}</p>
                <Tag className={styles.tag}>Bacsioi đề xuất</Tag>
              </div>
            </div>
            <p className={styles.address}>
              <IconMarkerPin01 /> {pharmacy.address}
            </p>
            <p className={styles.phone}>
              <IconPhone /> {pharmacy.phone}
            </p>
            <div className={styles.buttonsContainer}>
              <Button
                variant='outlined'
                className={styles.mapBtn}
                icon={<IconNavigationPointer01 />}
                onClick={() => handleOpenGoogleMaps(pharmacy)}
              >
                Tìm địa chỉ
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SidebarFindPharmacies;
