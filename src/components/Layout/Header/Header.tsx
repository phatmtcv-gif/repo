import { Layout } from 'antd';
import React, { useMemo } from 'react';
import { useIntl } from 'react-intl';
import { Link } from 'react-router-dom';

import { IconMarkerPin01 } from '@/assets/Icons';
import { useGetModalAtom, useMeAtom } from '@/atoms';
import { Badge, Button } from '@/components/ui';
import { useGetMe } from '@/hooks';
import { DoctorOnboardingModal, LoginModal, PharmacyOnboardingModal, RegisterModal } from '@/pages/Home/component';
import RegisterSuccessModal from '@/pages/Home/component/RegisterSuccessModal';
import { MODAL_TYPES } from '@/utils';

import styles from './Header.module.scss';
import Logo from './Logo/Logo';
import { Profile } from './Profile/Profile';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const { formatMessage } = useIntl();

  // Auto-fetch profile when accessToken is present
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
        <Logo />

        <nav className={styles.nav}>
          <Link to='/' className={styles.navLink}>
            {formatMessage({ id: 'nav_home' })}
          </Link>
          <a href='#' className={styles.navLink}>
            {formatMessage({ id: 'nav_health_info' })}
            <Badge className={styles.badge}>{formatMessage({ id: 'badge_new' })}</Badge>
          </a>
          <Button className={styles.pharmacyBtn} variant='outlined' icon={<IconMarkerPin01 />}>
            {formatMessage({ id: 'nav_pharmacy' })}
          </Button>
        </nav>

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
      </div>
    </AntHeader>
  );
};

export default Header;
