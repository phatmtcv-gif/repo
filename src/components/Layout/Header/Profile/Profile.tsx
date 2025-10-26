import { Avatar, Badge, Dropdown } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import {
  IconBell02,
  IconCalendar,
  IconFileCheck02,
  IconFileSearch02,
  IconLogout01,
  IconMedicine,
  IconUserCircle,
  IconWarning
} from '@/assets/Icons';
import { useGetModalAtom, useMeAtom } from '@/atoms';
import { Tag } from '@/components/ui';
import { useLogout } from '@/hooks/services';
import { DoctorProfile, PatientProfile, PharmacyProfile, ROLES } from '@/types/user';
import { MODAL_TYPES } from '@/utils';

import styles from './Profile.module.scss';

const ROLE_LABELS = {
  [ROLES.PATIENT]: 'role_patient',
  [ROLES.DOCTOR]: 'role_doctor',
  [ROLES.PHARMACY]: 'role_pharmacy'
};

export const Profile: React.FC = () => {
  const { logout } = useLogout();
  const { meInfo } = useMeAtom();
  const { formatMessage } = useIntl();
  const { openModal } = useGetModalAtom();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  // Get display name and role from profile
  const getName = () => {
    if (!meInfo) return 'User';
    if (meInfo.role === 'pharmacy') {
      const pharmacyProfile = meInfo as PharmacyProfile;
      return pharmacyProfile.pharmacy_name || 'Pharmacy';
    }
    if (meInfo.role === 'doctor') {
      const doctorProfile = meInfo as DoctorProfile;
      return doctorProfile.full_name || 'Doctor';
    }
    if (meInfo.role === 'patient') {
      const patientProfile = meInfo as PatientProfile;
      return patientProfile.full_name || 'Patient';
    }
    return 'User';
  };

  const getDisplayRole = () => {
    if (!meInfo) return ROLES.PATIENT;
    return meInfo.role;
  };

  const mapRoleToMenuRole = () => {
    if (!meInfo) return 'benhnhan';
    if (meInfo.role === 'patient') return 'benhnhan';
    if (meInfo.role === 'doctor') return 'bacsi';
    if (meInfo.role === 'pharmacy') return 'nhathuoc';
    return 'benhnhan';
  };

  const name = getName();
  const role = getDisplayRole();
  const menuRole = mapRoleToMenuRole();

  const renderMenu = () => {
    switch (menuRole) {
      case 'benhnhan':
        return (
          <>
            <div className={styles.menuTile}>{formatMessage({ id: 'patient_information_title' })}</div>
            <div className={styles.menuItem}>
              <IconUserCircle />
              <span>{formatMessage({ id: 'account_info_menu' })}</span>
            </div>
            <div className={styles.menuItem}>
              <IconCalendar />
              <span>{formatMessage({ id: 'appointment_info_menu' })}</span>
            </div>
            <div className={styles.menuItem}>
              <IconCalendar />
              <span>{formatMessage({ id: 'medical_history_menu' })}</span>
            </div>
            <div className={styles.menuItem}>
              <IconMedicine />
              <span>{formatMessage({ id: 'prescription_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={logout} style={{ cursor: 'pointer' }}>
              <IconLogout01 />
              <span>{formatMessage({ id: 'logout_menu' })}</span>
            </div>
          </>
        );

      case 'bacsi':
        return (
          <>
            <div className={styles.menuTile}>{formatMessage({ id: 'doctor_information_title' })}</div>
            {!meInfo?.is_verified && (
              <div
                className={`${styles.menuItem} ${styles.warningItem}`}
                onClick={() => {
                  setIsMenuOpen(false);
                  openModal(MODAL_TYPES.DOCTOR_ONBOARDING_MODAL);
                }}
                style={{ cursor: 'pointer', color: '#FF6B35' }}
              >
                <IconFileCheck02 />
                <span>{'Cần xác minh - Vui lòng tải lên chứng chỉ để được xác minh'}</span>
              </div>
            )}
            <div className={styles.menuItem}>
              <IconUserCircle />
              <span>{formatMessage({ id: 'account_info_menu' })}</span>
            </div>
            <div className={styles.menuItem}>
              <IconCalendar />
              <span>{formatMessage({ id: 'manage_appointments_menu' })}</span>
            </div>
            <div className={styles.menuItem}>
              <IconFileCheck02 />
              <span>{formatMessage({ id: 'prescribe_treat_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={logout} style={{ cursor: 'pointer' }}>
              <IconLogout01 />
              <span>{formatMessage({ id: 'logout_menu' })}</span>
            </div>
          </>
        );

      case 'nhathuoc':
        return (
          <>
            <div className={styles.menuTile}>{formatMessage({ id: 'pharmacy_information_title' })}</div>
            {!meInfo?.is_verified && (
              <div
                className={`${styles.menuItem} ${styles.warningItem}`}
                onClick={() => {
                  setIsMenuOpen(false);
                  openModal(MODAL_TYPES.PHARMACY_ONBOARDING_MODAL);
                }}
                style={{ cursor: 'pointer', color: '#FF6B35' }}
              >
                <IconFileSearch02 />
                <span>{'Cần xác minh - Vui lòng tải lên chứng chỉ để được xác minh'}</span>
              </div>
            )}
            <div className={styles.menuItem}>
              <IconUserCircle />
              <span>{formatMessage({ id: 'account_info_menu' })}</span>
            </div>
            <div className={styles.menuItem}>
              <IconFileSearch02 />
              <span>{formatMessage({ id: 'manage_prescriptions_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={logout} style={{ cursor: 'pointer' }}>
              <IconLogout01 />
              <span>{formatMessage({ id: 'logout_menu' })}</span>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  const menuContent = (
    <div className={styles.userMenu}>
      <div className={styles.header}>
        <Avatar className={styles.avatar}>{name?.charAt(0)?.toUpperCase() || 'U'}</Avatar>
        <div>
          <div className={styles.name}>{name}</div>
          <Tag className={`${styles.role} ${styles[menuRole]}`}>
            {formatMessage({ id: ROLE_LABELS[role] as 'role_patient' | 'role_doctor' | 'role_pharmacy' })}
          </Tag>
        </div>
      </div>
      {renderMenu()}
    </div>
  );

  return (
    <div className={styles.profileContainer}>
      <div className={styles.notification}>
        <IconBell02 />
        <Badge className={styles.badge} count={1} />
      </div>
      <Dropdown
        className={styles.dropdown}
        dropdownRender={() => menuContent}
        placement='bottomRight'
        trigger={['click']}
        arrow={false}
        open={isMenuOpen}
        onOpenChange={setIsMenuOpen}
      >
        <div className={styles.avatarContainer}>
          <Avatar className={styles.avatar}>{name?.charAt(0)?.toUpperCase() || 'U'}</Avatar>
          {!meInfo?.is_verified && (meInfo?.role === 'doctor' || meInfo?.role === 'pharmacy') && (
            <Badge className={styles.warningBadge} count={<IconWarning />} />
          )}
        </div>
      </Dropdown>
    </div>
  );
};
