import { Layout } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { IconLogoText, IconMarkerPin01 } from '@/assets/Icons';
import { BacSiOiLogoImg } from '@/assets/images';
import { useGetModalAtom } from '@/atoms';
import { Badge, Button } from '@/components/ui';
import { RegisterModal } from '@/pages/Home/component';
import { MODAL_TYPES, ROUTES } from '@/utils';

import styles from './Header.module.scss';

// import LanguageSwitcher from './LanguageSwitcher';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const { openModal } = useGetModalAtom();
  const navigate = useNavigate();
  const { formatMessage } = useIntl();

  const { isVisibleModal, closeModal } = useGetModalAtom();

  return (
    <AntHeader className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={() => navigate(ROUTES.HOME)}>
          <div className={styles.logoImage}>
            <img src={BacSiOiLogoImg} alt='BacsiOi Logo' />
          </div>
          <span className={styles.logoText}>
            <IconLogoText />
          </span>
        </div>

        <nav className={styles.nav}>
          <a href='#' className={styles.navLink}>
            {formatMessage({ id: 'nav_home' })}
          </a>
          <a href='#' className={styles.navLink}>
            {formatMessage({ id: 'nav_health_info' })}
            <Badge className={styles.badge}>{formatMessage({ id: 'badge_new' })}</Badge>
          </a>
          <Button className={styles.pharmacyBtn} variant='outlined' icon={<IconMarkerPin01 />}>
            {formatMessage({ id: 'nav_pharmacy' })}
          </Button>
        </nav>

        <div className={styles.auth}>
          <Button variant='outlined' onClick={() => openModal(MODAL_TYPES.REGISTER_MODAL)}>
            {formatMessage({ id: 'auth_register' })}
          </Button>
          <Button variant='filled'>{formatMessage({ id: 'auth_login' })}</Button>
          {/* <LanguageSwitcher /> */}
        </div>
        <RegisterModal open={isVisibleModal === MODAL_TYPES.REGISTER_MODAL} onClose={closeModal} />
      </div>
    </AntHeader>
  );
};

export default Header;
