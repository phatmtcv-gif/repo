import { Avatar, Dropdown } from 'antd';
import { ReactNode } from 'react';

import { IconCalendarDate, IconFile07, IconMarkerPin01, IconMedicine, IconUser02 } from '@/assets/Icons';
import { Tag } from '@/components/ui';
import { PrescriptionResponse } from '@/types/prescription';
import { formatDateTime } from '@/utils/datetime';

import { MoreOutlined } from '@ant-design/icons';

import styles from './PrescriptionCard.module.scss';

export interface PrescriptionCardProps {
  prescription: PrescriptionResponse;
  role: 'patient' | 'doctor';
  onDetailClick?: (prescriptionId: number) => void;
  buttonText?: string;
  dropdownMenuItems?: Array<{
    label: string;
    key: string;
    onClick: () => void;
    disabled?: boolean;
  }>;
}

const PrescriptionCard = ({
  prescription,
  role,
  onDetailClick,
  buttonText,
  dropdownMenuItems
}: PrescriptionCardProps) => {
  const patientName = prescription?.patient?.full_name || '--';
  const doctorName = prescription?.doctor?.full_name || '--';
  const diagnosis = prescription?.diagnosis ?? prescription?.notes ?? '--';
  const createdDate = formatDateTime(prescription?.created_at);
  const medicationCount = prescription?.items?.length || 0;

  // For patient role: show doctor's avatar
  // For doctor role: show patient's avatar
  const avatarUrl =
    role === 'patient'
      ? prescription?.doctor?.avatar && prescription.doctor.avatar.trim() !== ''
        ? prescription.doctor.avatar
        : `https://api.dicebear.com/7.x/avataaars/svg?seed=${prescription?.doctor?.id || 0}`
      : prescription?.patient?.avatar && prescription.patient.avatar.trim() !== ''
        ? prescription.patient.avatar
        : `https://api.dicebear.com/7.x/avataaars/svg?seed=${prescription?.patient?.id || 0}`;

  const gender = prescription?.patient?.gender === 'male' ? 'Nam' : 'Nữ';
  const address = prescription?.patient?.address || '--';

  // Main display name and tag
  const mainName = role === 'patient' ? doctorName : patientName;
  const mainTag = role === 'patient' ? 'Bác sĩ kê đơn' : 'Người khám bệnh';
  const secondaryInfo = role === 'patient' ? `Bệnh nhân ${patientName}` : null;

  // Action button/dropdown
  const renderAction = (): ReactNode => {
    if (onDetailClick) {
      const displayText = buttonText || (role === 'patient' ? 'Chi tiết' : 'Cập nhật');
      return (
        <button className={styles.detailButton} type='button' onClick={() => onDetailClick(prescription.id)}>
          {displayText}
        </button>
      );
    }

    if (role === 'doctor' && dropdownMenuItems) {
      return (
        <Dropdown menu={{ items: dropdownMenuItems }} trigger={['click']} placement='bottomRight'>
          <button className={styles.ellipsisBtn} type='button'>
            <MoreOutlined />
          </button>
        </Dropdown>
      );
    }

    return null;
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.patientInfoContainer}>
          <Avatar src={avatarUrl} size={61} className={styles.avatar} />
          <div className={styles.patientInfo}>
            <Tag className={styles.tag}>{mainTag}</Tag>
            <h3 className={styles.doctorName}>{role === 'patient' ? `PGS.BS ${mainName}` : mainName}</h3>
            {secondaryInfo && <p className={styles.patientName}>{secondaryInfo}</p>}
          </div>
        </div>

        {renderAction()}
      </div>

      <div className={styles.infoRow}>
        <IconUser02 />
        <span className={styles.infoLabel}>Giới tính</span>
        <span className={styles.infoValue}>{gender}</span>
      </div>

      <div className={styles.infoRow}>
        <IconFile07 />
        <span className={styles.infoLabel}>Chuẩn đoán</span>
        <span className={styles.infoValue} style={{ fontWeight: 700 }}>
          {diagnosis}
        </span>
      </div>

      <div className={styles.infoRow}>
        <IconCalendarDate />
        <span className={styles.infoLabel}>Ngày tạo đơn</span>
        <span className={styles.infoValue}>{createdDate}</span>
      </div>

      <div className={styles.infoRow}>
        <IconMarkerPin01 color='secondary' />
        <span className={styles.infoLabel}>Địa chỉ</span>
        <span className={styles.infoValue}>{address}</span>
      </div>

      <div className={styles.infoRow}>
        <IconMedicine />
        <span className={styles.infoLabel}>Số lượng thuốc</span>
        <span className={styles.infoValue}>{medicationCount} loại</span>
      </div>
    </div>
  );
};

export default PrescriptionCard;
