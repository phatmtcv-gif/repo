import { Layout } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { IconLogoText, IconMarkerPin01 } from '@/assets/Icons';
import { BacSiOiLogoImg } from '@/assets/images';
import { Badge, Button } from '@/components/ui';
import { ROUTES } from '@/utils';

import styles from './Header.module.scss';

// import LanguageSwitcher from './LanguageSwitcher';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { formatMessage } = useIntl();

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
            {formatMessage({ id: 'nav_home', defaultMessage: 'Trang chủ' })}
          </a>
          <a href='#' className={styles.navLink}>
            {formatMessage({ id: 'nav_health_info', defaultMessage: 'Thông tin y tế' })}
            <Badge className={styles.badge}>{formatMessage({ id: 'badge_new', defaultMessage: 'Mới' })}</Badge>
          </a>
          <Button className={styles.pharmacyBtn} variant='outlined' icon={<IconMarkerPin01 />}>
            {formatMessage({ id: 'nav_pharmacy', defaultMessage: 'Tìm nhà thuốc' })}
          </Button>
        </nav>

        <div className={styles.auth}>
          <Button variant='outlined'>{formatMessage({ id: 'auth_register', defaultMessage: 'Đăng ký' })}</Button>
          <Button variant='filled'>{formatMessage({ id: 'auth_login', defaultMessage: 'Đăng nhập' })}</Button>
          {/* <LanguageSwitcher /> */}
        </div>
      </div>
    </AntHeader>
  );
};

export default Header;
