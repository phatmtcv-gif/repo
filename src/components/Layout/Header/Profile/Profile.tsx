import { Avatar, Badge, Dropdown } from 'antd';
import React, { useCallback, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { useLocation, useNavigate } from 'react-router-dom';

import {
  IconBell02,
  IconCalendar,
  IconClock,
  IconFile,
  IconFileCheck02,
  IconFileSearch02,
  IconLogout01,
  IconMedicine,
  IconUserCircle,
  IconWarning
} from '@/assets/Icons';
import { useMeAtom } from '@/atoms';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import { Tag } from '@/components/ui';
import { useLogout, useNotificationCount } from '@/hooks';
import { useIsMobile } from '@/hooks/utils';
import { PharmacyProfile, Role } from '@/types/user';
import { ListMenuKeys, MODAL_TYPES, ROLES, ROLE_LABELS, ROUTES } from '@/utils';

import NotificationDropdown, { NotificationDropdownRef } from './NotificationDropdown/NotificationDropdown';
import styles from './Profile.module.scss';

interface ProfileProps {
  name: string;
  role: Role;
  isVerified?: boolean;
  avatarUrl?: string;
}

export const Profile: React.FC<ProfileProps> = ({ name, role, isVerified = true, avatarUrl }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationDropdownOpen, setNotificationDropdownOpen] = useState(false);
  const notificationDropdownRef = useRef<NotificationDropdownRef>(null);
  const navigate = useNavigate();

  const { meInfo } = useMeAtom();

  const { formatMessage } = useIntl();
  const { logout } = useLogout();
  const { openModal } = useGetModalAtom();
  const { unread } = useNotificationCount();
  const isMobile = useIsMobile();
  const location = useLocation();

  const isManagementPage = location.pathname.includes(ROUTES.MANAGEMENT);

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

  // Check if pharmacy certificates are missing
  const isPharmacyCertificatesMissing = () => {
    if (role !== ROLES.PHARMACY || !meInfo) return false;

    // Type narrowing for pharmacy profile
    const pharmacyInfo = meInfo as PharmacyProfile;

    const hasBusinessLicense = pharmacyInfo?.business_license && pharmacyInfo?.business_license?.length > 0;
    const hasCertOfEligibility =
      pharmacyInfo?.cert_of_eligibility_pharmacy && pharmacyInfo?.cert_of_eligibility_pharmacy?.length > 0;
    const hasCertDrugDistribution =
      pharmacyInfo?.cert_drug_distribution && pharmacyInfo?.cert_drug_distribution?.length > 0;
    const hasCertGoodMedicine = pharmacyInfo?.cert_good_medicine && pharmacyInfo?.cert_good_medicine?.length > 0;

    return !hasBusinessLicense || !hasCertOfEligibility || !hasCertDrugDistribution || !hasCertGoodMedicine;
  };
  const renderMenu = () => {
    switch (role) {
      case ROLES.PATIENT:
        return (
          <>
            <div className={styles.menuTile}>Thông tin bệnh nhân</div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.ACCOUNT_INFO)}>
              <IconUserCircle />
              <span>Hồ sơ tài khoản</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.PROFILE_MEDICAL_INFO)}>
              <IconFile />
              <span>Hồ sơ y tế</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.BOOKING_INFO)}>
              <IconCalendar />
              <span>Lịch sử khám bệnh</span>
            </div>
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.PRESCRIPTIONS)}>
              <IconMedicine />
              <span>Lịch sử mua thuốc</span>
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
            {!isVerified && (
              <div
                className={styles.menuItem}
                style={{ backgroundColor: '#FFAB0014' }}
                onClick={handleUpdateCertificate}
              >
                <IconClock type='primary' />
                <span style={{ fontSize: '12px', fontWeight: 400, color: '#B76E00' }}>
                  {'Hồ sơ của bạn đang chờ phê duyệt'}
                </span>
              </div>
            )}
            <div className={styles.menuTile}>Thông tin Bác sĩ</div>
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
            <div className={styles.menuItem} onClick={() => handleMenuItemClick(ListMenuKeys.BLOG_MANAGEMENT)}>
              <IconCalendar />
              <span>Quản lý bài viết</span>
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
              <div
                className={styles.menuItem}
                style={{ backgroundColor: '#FFAB0014' }}
                onClick={isPharmacyCertificatesMissing() ? handleUpdateCertificate : undefined}
              >
                <IconWarning />
                {isPharmacyCertificatesMissing() ? (
                  <span>{formatMessage({ id: 'update_certificate_menu' })}</span>
                ) : (
                  <span style={{ fontSize: '12px', fontWeight: 400, color: '#B76E00' }}>
                    {'Hồ sơ của bạn đang chờ phê duyệt'}
                  </span>
                )}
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
        <Avatar className={styles.avatar} src={avatarUrl ? avatarUrl : undefined}>
          {name?.charAt?.(0)?.toUpperCase?.()}
        </Avatar>
        <div>
          <div className={styles.name}>{name}</div>
          <Tag className={`${styles.role} ${styles[role]}`}>{ROLE_LABELS[role]}</Tag>
        </div>
      </div>
      {renderMenu()}
    </div>
  );

  const notificationContent = useCallback(
    () => (
      <NotificationDropdown
        ref={notificationDropdownRef}
        open={notificationDropdownOpen}
        role={role}
        onClose={() => setNotificationDropdownOpen(false)}
      />
    ),
    [notificationDropdownOpen, role]
  );

  const handleNotificationDropdownChange = useCallback((open: boolean) => {
    setNotificationDropdownOpen(open);
    if (open) {
      // Refresh first page when dropdown opens
      notificationDropdownRef.current?.refreshFirstPage();
    }
  }, []);

  const handleNotificationClick = () => {
    if (isMobile) {
      navigate(ROUTES.NOTIFICATIONS);
      return;
    }
    setNotificationDropdownOpen((prev) => !prev);
  };

  return (
    <div className={styles.profileContainer}>
      {!isMobile ? (
        <Dropdown
          className={styles.notificationDropdown}
          popupRender={() => notificationContent()}
          placement='bottomRight'
          trigger={['click']}
          arrow={false}
          open={notificationDropdownOpen}
          destroyOnHidden={false}
          onOpenChange={handleNotificationDropdownChange}
        >
          <div className={`${styles.notification} ${unread >= 100 ? styles.notificationLarge : ''}`}>
            <Badge count={unread > 0 ? unread : 0} size='small' style={{ right: 0, marginTop: 0 }}>
              <IconBell02 />
            </Badge>
          </div>
        </Dropdown>
      ) : (
        <button
          type='button'
          className={`${styles.notification} ${styles.notificationButton} ${
            unread >= 100 ? styles.notificationLarge : ''
          }`}
          onClick={handleNotificationClick}
        >
          <Badge count={unread > 0 ? unread : 0} size='small' style={{ right: 0, marginTop: 0 }}>
            <IconBell02 />
          </Badge>
        </button>
      )}
      {!isManagementPage && !isMobile && (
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
            <Avatar className={styles.avatar} src={avatarUrl ? avatarUrl : undefined}>
              {name?.charAt?.(0)?.toUpperCase?.()}
            </Avatar>
          </div>
        </Dropdown>
      )}
    </div>
  );
};
