import { Card } from 'antd';
import React from 'react';

import {
  IconFileMedicine,
  IconMarkerPin01,
  IconNavigationPointer01,
  IconPhone,
  IconSearch,
  IconTarget02
} from '@/assets/Icons';
import { BacSiOiLogoImg } from '@/assets/images';
import { Button, Tag } from '@/components/ui';
import Input from '@/components/ui/Input/Input';
import { PrescriptionResponse } from '@/types/prescription';
import { PharmacyProfile } from '@/types/user';

import styles from './SidebarSearchPharmacies.module.scss';

interface SidebarSearchPharmaciesProps {
  selectedPharmacy: PharmacyProfile | null;
  setSelectedPharmacy: (pharmacy: PharmacyProfile | null) => void;
  setOpenConfirm: (open: boolean) => void;
  pharmacies: PharmacyProfile[];
  prescriptionDetail: PrescriptionResponse | null;
  searchAddress: string;
  setSearchAddress: (value: string) => void;
}

const SidebarSearchPharmacies = ({
  setSelectedPharmacy,
  setOpenConfirm,
  pharmacies,
  prescriptionDetail,
  searchAddress,
  setSearchAddress
}: SidebarSearchPharmaciesProps) => {
  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <h3 className={styles.title}>Chọn nhà thuốc</h3>
        <div className={styles.patientInfo}>
          <div className={styles.avatar}>
            <IconFileMedicine />
          </div>
          <div>
            <p className={styles.name}>{prescriptionDetail?.patient.full_name}</p>
            <p className={styles.desc}>Chọn nhà thuốc để xử lý đơn thuốc</p>
          </div>
          <div>
            <IconTarget02 />
          </div>
        </div>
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
          <Card key={pharmacy.id} className={styles.card}>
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
              <Button variant='outlined' className={styles.mapBtn} icon={<IconNavigationPointer01 />}>
                Tìm địa chỉ
              </Button>
              <Button
                variant='filled'
                className={styles.selectBtn}
                onClick={() => {
                  setSelectedPharmacy(pharmacy);
                  setOpenConfirm(true);
                }}
              >
                Chọn nhà thuốc
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SidebarSearchPharmacies;
