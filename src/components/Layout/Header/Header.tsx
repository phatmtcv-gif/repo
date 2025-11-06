import { Layout } from 'antd';
import React, { useMemo, useState } from 'react';
import { useIntl } from 'react-intl';

import { IconMenu03 } from '@/assets/Icons';
import { useGetModalAtom, useMeAtom } from '@/atoms';
import { Button } from '@/components/ui';
import { useGetMe } from '@/hooks';
import { DoctorOnboardingModal, LoginModal, PharmacyOnboardingModal, RegisterModal } from '@/pages/Home/component';
import ForgotPassword from '@/pages/Home/component/ForgotPassword';
import RegisterSuccessModal from '@/pages/Home/component/RegisterSuccessModal';
import { MODAL_TYPES } from '@/utils';

import styles from './Header.module.scss';
import Logo from './Logo/Logo';
import Navigation from './Navigation/Navigation';
import { Profile } from './Profile/Profile';
import SideMenu from './SiderMobile/SideMenu';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const { formatMessage } = useIntl();
  const [openSideMenu, setOpenSideMenu] = useState(false);

  const { meInfo } = useMeAtom();
  const { openModal, isVisibleModal, closeModal } = useGetModalAtom();

  useGetMe();

  const isVisibleDoctorModal = isVisibleModal === MODAL_TYPES.DOCTOR_ONBOARDING_MODAL;
  const isVisiblePharmacyModal = isVisibleModal === MODAL_TYPES.PHARMACY_ONBOARDING_MODAL;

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
            <Profile role={meInfo?.role} name={name} isVerified={meInfo?.is_verified} />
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
        <RegisterSuccessModal />
        <LoginModal />
        <DoctorOnboardingModal open={isVisibleDoctorModal} onClose={closeModal} />
        <PharmacyOnboardingModal open={isVisiblePharmacyModal} onClose={closeModal} />
        <ForgotPassword />
      </div>
      <SideMenu open={openSideMenu} onClose={() => setOpenSideMenu(false)} />
    </AntHeader>
  );
};

export default Header;
