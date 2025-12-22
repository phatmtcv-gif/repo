import { Layout } from 'antd';
import React, { useEffect, useMemo, useState } from 'react';
import { useIntl } from 'react-intl';
import { useLocation } from 'react-router-dom';

import { IconMenu03 } from '@/assets/Icons';
import { useGetModalAtom, useMeAtom } from '@/atoms';
import { Button } from '@/components/ui';
import { useGetMe } from '@/hooks';
import { LoginModal, PharmacyOnboardingModal, RegisterModal } from '@/pages/Home/component';
import ForgotPassword from '@/pages/Home/component/ForgotPassword';
import ModalPendingApproval from '@/pages/Home/component/ModalPendingApproval';
import { DoctorOnboardingModal } from '@/pages/Home/component/RegisterModal/DoctorOnboardingModal';
import DoctorOnboardingSuccessModal from '@/pages/Home/component/RegisterModal/DoctorOnboardingSuccessModal';
import {
  getJustRegistered,
  setJustRegistered
} from '@/pages/Home/component/RegisterModal/DoctorOnboardingSuccessModal/DoctorOnboardingSuccessModal';
import { Role } from '@/types/user';
import {
  MODAL_TYPES,
  ROLES,
  STORAGE_APPROVAL_MODAL_SHOWN,
  STORAGE_IS_APPROVED,
  getLocalStorage,
  setLocalStorage
} from '@/utils';
import { ROUTES } from '@/utils/pathRoutes';

import styles from './Header.module.scss';
import Logo from './Logo/Logo';
import Navigation from './Navigation/Navigation';
import { Profile } from './Profile/Profile';
import SideMenu from './SiderMobile/SideMenu';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const { formatMessage } = useIntl();
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const location = useLocation();

  const { meInfo } = useMeAtom();
  const { openModal, isVisibleModal } = useGetModalAtom();

  useGetMe();

  const isVisibleDoctorModal = isVisibleModal === MODAL_TYPES.DOCTOR_ONBOARDING_MODAL;
  const isVisiblePharmacyModal = isVisibleModal === MODAL_TYPES.PHARMACY_ONBOARDING_MODAL;
  const isVisibleDoctorSuccessModal = isVisibleModal === MODAL_TYPES.DOCTOR_ONBOARDING_SUCCESS_MODAL;
  const isVisiblePharmacySuccessModal = isVisibleModal === MODAL_TYPES.PHARMACY_ONBOARDING_SUCCESS_MODAL;

  const name = useMemo(() => {
    switch (meInfo?.role) {
      case 'doctor':
        return meInfo?.full_name;
      case 'pharmacy':
        return meInfo?.pharmacy_name;
      case 'patient':
        return meInfo?.full_name;
      default:
        return '';
    }
  }, [meInfo]);

  const isVerified = getLocalStorage(STORAGE_IS_APPROVED, false);
  const isHomePage = location.pathname === ROUTES.HOME;

  useEffect(() => {
    // Don't show approval modal if onboarding or success modals are visible
    if (
      isVisibleDoctorModal ||
      isVisiblePharmacyModal ||
      isVisibleDoctorSuccessModal ||
      isVisiblePharmacySuccessModal
    ) {
      return;
    }

    if (!isHomePage) {
      return;
    }

    // Check if user just registered in this session (global variable)
    if (getJustRegistered()) {
      // Clear the flag and don't show approval modal
      // setJustRegistered(false);
      return;
    }

    const approvalModalShown = getLocalStorage(STORAGE_APPROVAL_MODAL_SHOWN, false);

    if (
      meInfo?.is_verified === false &&
      (meInfo?.role === ROLES.DOCTOR || meInfo?.role === ROLES.PHARMACY) &&
      !approvalModalShown
    ) {
      setLocalStorage(STORAGE_APPROVAL_MODAL_SHOWN, true);
      openModal(MODAL_TYPES.PENDING_APPROVAL_MODAL);
    } else if (
      meInfo?.is_verified === true &&
      (meInfo?.role === ROLES.DOCTOR || meInfo?.role === ROLES.PHARMACY) &&
      !isVerified &&
      !approvalModalShown
    ) {
      setLocalStorage(STORAGE_IS_APPROVED, true);
      setLocalStorage(STORAGE_APPROVAL_MODAL_SHOWN, true);
      openModal(MODAL_TYPES.APPROVED_APPROVAL_MODAL);
    }
  }, [
    meInfo?.is_verified,
    meInfo?.role,
    openModal,
    isVerified,
    isHomePage,
    isVisibleDoctorModal,
    isVisiblePharmacyModal,
    isVisibleDoctorSuccessModal,
    isVisiblePharmacySuccessModal
  ]);

  return (
    <AntHeader className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logoSection}>
          <div className={styles.menuIcon} onClick={() => setOpenSideMenu(true)}>
            <IconMenu03 />
          </div>
          <Logo />
        </div>

        <Navigation className={styles.navigation} />

        {meInfo?.id ? (
          <div className={styles.profile}>
            <Profile
              role={meInfo?.role as Role}
              name={name || ''}
              isVerified={meInfo?.is_verified}
              avatarUrl={meInfo?.avatar ?? ''}
            />
          </div>
        ) : (
          <div className={styles.auth}>
            <Button variant='outlined' onClick={() => openModal(MODAL_TYPES.REGISTER_MODAL)}>
              {formatMessage({ id: 'auth_register' })}
            </Button>
            <Button onClick={() => openModal(MODAL_TYPES.LOGIN_MODAL)} variant='filled'>
              {formatMessage({ id: 'auth_login' })}
            </Button>
          </div>
        )}
        <RegisterModal />
        <LoginModal />
        <DoctorOnboardingModal />
        <DoctorOnboardingSuccessModal />
        <PharmacyOnboardingModal />
        <ForgotPassword />
        <ModalPendingApproval />
      </div>
      <SideMenu open={openSideMenu} onClose={() => setOpenSideMenu(false)} />
    </AntHeader>
  );
};

export default Header;
