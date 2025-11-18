import { Avatar, Dropdown } from 'antd';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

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
import { useGetModalAtom } from '@/atoms/ModalAtom';
import { Tag } from '@/components/ui';
import { useLogout } from '@/hooks';
import { Role } from '@/types/user';
import { ListMenuKeys, MODAL_TYPES, ROLES, ROLE_LABELS, ROUTES } from '@/utils';

import styles from './Profile.module.scss';

interface ProfileProps {
  name: string;
  role: Role;
  isVerified?: boolean;
}

export const Profile: React.FC<ProfileProps> = ({ name, role, isVerified = true }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const { formatMessage } = useIntl();
  const { logout } = useLogout();
  const { openModal } = useGetModalAtom();

  const handleMenuItemClick = (key: (typeof ListMenuKeys)[keyof typeof ListMenuKeys]) => {
    setDropdownOpen(false);
    navigate(`${ROUTES.MANAGEMENT}?selected_key=${key}`);
  };

  const handleLogoutClick = () => {
    setDropdownOpen(false);
    logout();
  };

  const handleUpdateCertificate = () => {
    setDropdownOpen(false);
    if (role === ROLES.DOCTOR) {
      openModal(MODAL_TYPES.DOCTOR_ONBOARDING_MODAL);
    } else if (role === ROLES.PHARMACY) {
      openModal(MODAL_TYPES.PHARMACY_ONBOARDING_MODAL);
    }
  };
  const renderMenu = () => {
    switch (role) {
      case ROLES.PATIENT:
        return (
          <>
            <div className={styles.menuTile}>Thông tin bệnh nhân</div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.ACCOUNT_INFO)}>
              <IconUserCircle />
              <span>{formatMessage({ id: 'account_info_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.BOOKING_INFO)}>
              <IconCalendar />
              <span>{formatMessage({ id: 'appointment_info_menu' })}</span>
            </div>
            <div className={styles.menuItem}>
              <IconCalendar />
              <span>{formatMessage({ id: 'medical_history_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.PRESCRIPTIONS)}>
              <IconMedicine />
              <span>{formatMessage({ id: 'prescription_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={handleLogoutClick}>
              <IconLogout01 />
              <span>{formatMessage({ id: 'logout_menu' })}</span>
            </div>
          </>
        );

      case ROLES.DOCTOR:
        return (
          <>
            <div className={styles.menuTile}>Thông tin Bác sĩ</div>
            {!isVerified && (
              <div className={styles.menuItem} onClick={handleUpdateCertificate}>
                <IconWarning />
                <span>{formatMessage({ id: 'update_certificate_menu' })}</span>
              </div>
            )}
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.ACCOUNT_INFO)}>
              <IconUserCircle />
              <span>{formatMessage({ id: 'account_info_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.SCHEDULE_MANAGEMENT)}>
              <IconCalendar />
              <span>{formatMessage({ id: 'manage_appointments_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.TREATMENT)}>
              <IconFileCheck02 />
              <span>{formatMessage({ id: 'prescribe_treat_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={handleLogoutClick}>
              <IconLogout01 />
              <span>{formatMessage({ id: 'logout_menu' })}</span>
            </div>
          </>
        );

      case ROLES.PHARMACY:
        return (
          <>
            <div className={styles.menuTile}>Thông tin nhà thuốc</div>
            {!isVerified && (
              <div className={styles.menuItem} onClick={handleUpdateCertificate}>
                <IconWarning />
                <span>{formatMessage({ id: 'update_certificate_menu' })}</span>
              </div>
            )}
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.ACCOUNT_INFO)}>
              <IconUserCircle />
              <span>{formatMessage({ id: 'account_info_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.DRUG_MANAGEMENT)}>
              <IconFileSearch02 />
              <span>{formatMessage({ id: 'manage_prescriptions_menu' })}</span>
            </div>
            <div className={styles.menuItem} onClick={handleLogoutClick}>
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
        <Avatar className={styles.avatar}>{name?.charAt?.(0)?.toUpperCase?.()}</Avatar>
        <div>
          <div className={styles.name}>{name}</div>
          <Tag className={`${styles.role} ${styles[role]}`}>{ROLE_LABELS[role]}</Tag>
        </div>
      </div>
      {renderMenu()}
    </div>
  );

  return (
    <div className={styles.profileContainer}>
      <div className={styles.notification}>
        <IconBell02 />
        {/* <Badge className={styles.badge} count={1} /> */}
      </div>
      <Dropdown
        className={styles.dropdown}
        dropdownRender={() => menuContent}
        placement='bottomRight'
        trigger={['click']}
        arrow={false}
        open={dropdownOpen}
        onOpenChange={setDropdownOpen}
      >
        <div className={styles.avatarWrapper}>
          <Avatar className={styles.avatar}>{name?.charAt?.(0)?.toUpperCase?.()}</Avatar>
          {!isVerified && (role === ROLES.DOCTOR || role === ROLES.PHARMACY) && (
            <div className={styles.warningBadge}>
              <IconWarning width={20} height={20} />
            </div>
          )}
        </div>
      </Dropdown>
    </div>
  );
};
